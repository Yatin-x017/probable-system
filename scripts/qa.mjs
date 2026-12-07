import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";

const BASE_URL = process.env.BASE_URL || "http://127.0.0.1:3000";
const CHROME_PATH = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const SCREENS_DIR = path.resolve("qa/screens");
const modeAll = process.argv.includes("--all");
const onlyArg = process.argv.find((a) => a.startsWith("--only="))?.slice(7).split(",").filter(Boolean);
const modeDebug = process.argv.includes("--debug");

function parseRegistry() {
  const src = fs.readFileSync(path.resolve("lib/page-registry.ts"), "utf8");
  const entries = [];
  const rowRe = /\[\s*"([^"]+)",\s*"([^"]+)",\s*"([^"]+)",\s*"([^"]+)"(?:\s*,\s*"([^"]+)")?(?:\s*,\s*"([^"]+)")?\s*\]/g;
  for (const m of src.matchAll(rowRe)) {
    const [, id, label, group, route, fifth, sixth] = m;
    if (!id || !route || !route.startsWith("/")) continue;
    const isStateArray = fifth && !["built", "stub"].includes(fifth);
    entries.push({
      id,
      label,
      group,
      route,
      viewport: sixth === "mobile" ? "mobile" : "both",
      kind: isStateArray ? "state" : "page",
    });
  }
  return entries;
}

class CdpClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 1;
    this.pending = new Map();
    this.events = new Map();
  }

  async connect() {
    await new Promise((resolve, reject) => {
      this.ws.addEventListener("open", resolve, { once: true });
      this.ws.addEventListener("error", reject, { once: true });
    });
    this.ws.addEventListener("message", (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      } else if (msg.method) {
        const listeners = this.events.get(msg.method) || [];
        for (const fn of listeners) fn(msg.params);
      }
    });
  }

  send(method, params = {}) {
    const id = this.id++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  on(method, fn) {
    const list = this.events.get(method) || [];
    list.push(fn);
    this.events.set(method, list);
  }

  off(method, fn) {
    const list = this.events.get(method) || [];
    this.events.set(
      method,
      list.filter((f) => f !== fn)
    );
  }

  close() {
    this.ws.close();
  }
}

async function launchChrome(port) {
  const userDataDir = `/tmp/yats-qa-chrome-${port}`;
  fs.rmSync(userDataDir, { recursive: true, force: true });
  const proc = spawn(
    CHROME_PATH,
    [
      "--headless=new",
      "--no-sandbox",
      "--disable-gpu",
      `--remote-debugging-port=${port}`,
      `--user-data-dir=${userDataDir}`,
      "about:blank",
    ],
    { stdio: "ignore" }
  );

  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      if (res.ok) {
        const targets = await res.json();
        const page = targets.find((t) => t.type === "page") || targets[0];
        if (page?.webSocketDebuggerUrl) return { proc, wsUrl: page.webSocketDebuggerUrl };
      }
    } catch {}
    await new Promise((r) => setTimeout(r, 150));
  }
  proc.kill("SIGKILL");
  throw new Error("Timed out waiting for headless Chrome");
}

async function evaluate(cdp, expression) {
  const res = await cdp.send("Runtime.evaluate", {
    expression,
    returnByValue: true,
    awaitPromise: true,
  });
  if (res.exceptionDetails) {
    throw new Error(res.exceptionDetails.text || "Evaluation failed");
  }
  return res.result?.value;
}

async function navigateAndCheck(cdp, entry, width, height, takeScreenshot) {
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: 1,
    mobile: width <= 480,
  });

  const consoleErrors = [];
  const onConsole = (p) => {
    if (p.type === "error") consoleErrors.push(p.args?.[0]?.value || "console error");
  };
  const onException = (p) => {
    consoleErrors.push(p.exceptionDetails?.exception?.description || p.exceptionDetails?.text || "page exception");
  };
  cdp.on("Runtime.consoleAPICalled", onConsole);
  cdp.on("Runtime.exceptionThrown", onException);

  let loadHandler;
  const loaded = new Promise((resolve) => {
    loadHandler = () => resolve();
    cdp.on("Page.loadEventFired", loadHandler);
  });

  try {
    await cdp.send("Page.navigate", { url: `${BASE_URL}${entry.route}` });
    await Promise.race([loaded, new Promise((r) => setTimeout(r, 8000))]);
    await evaluate(
      cdp,
      `(() => {
        if (${JSON.stringify(entry.id !== "cookie-note")}) {
          document.cookie = 'yats-cookie-consent=accepted; path=/; max-age=31536000; SameSite=Lax';
          const banner = document.querySelector('.cookie-note');
          if (banner) banner.remove();
        }
        return document.fonts.ready.then(() => new Promise(r => setTimeout(r, 250)));
      })()`
    );

    const metrics = await evaluate(
      cdp,
      `(() => {
        const h1s = Array.from(document.querySelectorAll('h1'));
        const overflow = document.documentElement.scrollWidth > window.innerWidth + 1;
        const glassEls = Array.from(document.querySelectorAll('.glass, .glass-card, .site-nav'));
        const glassOk = glassEls.every(el => {
          const s = getComputedStyle(el);
          return (s.backdropFilter && s.backdropFilter !== 'none') || (s.webkitBackdropFilter && s.webkitBackdropFilter !== 'none');
        });
        const bodyFont = getComputedStyle(document.body).fontFamily;
        const scriptEls = Array.from(document.querySelectorAll('.script-line'));
        const scriptFontsOk = scriptEls.every(el => /Caveat/i.test(getComputedStyle(el).fontFamily));
        const h1Text = h1s[0]?.textContent?.trim() || '';
        const lowerTargets = Array.from(document.querySelectorAll('h1, h2, h3, .button, .chip, .nav-link'));
        const allow = ['DR Telecommunication', 'Bharat Money Book', 'Crumb and Confetti', 'Crumb & Confetti', 'Yatin', 'I', "I'm", 'Google', 'POS', 'Hi', 'UPI', 'Yats Web Tools', 'Crumb & Confetti Booking', 'Stock & Inventory Tracker', 'Yats Client Portal', 'Deepak R.', 'Suresh K.', 'Priya M.', 'DR Telecommunication POS', 'DR', 'Yats'];
        const badCase = [];
        for (const el of lowerTargets) {
          if (el.closest('svg')) continue;
          let t = el.textContent?.trim() || '';
          for (const word of allow) t = t.split(word).join('');
          if (t !== t.toLowerCase()) badCase.push(el.textContent?.trim());
        }
        const leftEdges = Array.from(document.querySelectorAll('.home-copy, .public-section h2, .footer-glass')).map(el => Math.round(el.getBoundingClientRect().left));
        return {
          h1Count: h1s.length,
          h1Text,
          overflow,
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
          glassCount: glassEls.length,
          glassOk,
          bodyFont,
          scriptCount: scriptEls.length,
          scriptFontsOk,
          badCase,
          leftEdges,
          docHeight: Math.min(document.documentElement.scrollHeight, 12000),
          debugInfo: ${JSON.stringify(modeDebug)} ? Array.from(document.querySelectorAll('.faq-section, .faq-shell, .nimbus-faq, .nf-glass, .nf-water, .nf-item, .about-cta, .site-footer')).map(el => ({
            cls: el.className,
            rect: el.getBoundingClientRect(),
            disp: getComputedStyle(el).display,
            pos: getComputedStyle(el).position,
            op: getComputedStyle(el).opacity
          })) : undefined
        };
      })()`
    );

    if (takeScreenshot) {
      const vpName = width === 1440 ? "desktop" : "mobile";
      const captureHeight = Math.min(metrics.docHeight || height, 12000);
      const { data } = await cdp.send("Page.captureScreenshot", {
        format: "png",
        captureBeyondViewport: true,
        clip: { x: 0, y: 0, width, height: captureHeight, scale: 1 },
      });
      fs.writeFileSync(path.join(SCREENS_DIR, `${entry.id}-${vpName}.png`), Buffer.from(data, "base64"));
    }

    return { ...metrics, consoleErrors };
  } finally {
    cdp.off("Runtime.consoleAPICalled", onConsole);
    cdp.off("Runtime.exceptionThrown", onException);
    cdp.off("Page.loadEventFired", loadHandler);
  }
}

async function main() {
  fs.mkdirSync(SCREENS_DIR, { recursive: true });
  const registry = parseRegistry();
  const targets = onlyArg?.length
    ? registry.filter((e) => onlyArg.includes(e.id))
    : modeAll
    ? registry.filter((e) => !e.id.startsWith("map-"))
    : registry.filter((e) =>
        [
          "home",
          "work",
          "work-detail",
          "services",
          "care-plans",
          "about",
          "contact",
          "start",
          "quote",
          "checkout",
          "thanks",
          "client-login",
          "client-progress",
          "client-deliverables",
          "studio-login",
          "crm",
          "ams",
          "admin",
          "cms",
          "cold-mail",
          "revenue",
          "follow-ups",
          "goals",
        ].includes(e.id)
      );

  const port = 9333;
  const { proc, wsUrl } = await launchChrome(port);
  const cdp = new CdpClient(wsUrl);
  await cdp.connect();
  await cdp.send("Page.enable");
  await cdp.send("Runtime.enable");

  const results = [];
  let failures = 0;

  try {
    for (const entry of targets) {
      const viewports = entry.viewport === "mobile" ? [[390, 844]] : [[1440, 900], [390, 844]];
      for (const [w, h] of viewports) {
        const res = await navigateAndCheck(cdp, entry, w, h, true);
        const edgeAligned =
          entry.id !== "home" ||
          w !== 1440 ||
          res.leftEdges.length < 2 ||
          res.leftEdges.every((x) => Math.abs(x - res.leftEdges[0]) <= 2);

        const ok =
          res.h1Count === 1 &&
          !res.overflow &&
          res.glassOk &&
          /Manrope/i.test(res.bodyFont) &&
          res.scriptFontsOk &&
          res.badCase.length === 0 &&
          edgeAligned &&
          res.consoleErrors.length === 0;

        if (!ok) failures++;
        results.push({
          id: entry.id,
          viewport: w,
          ok,
          h1Count: res.h1Count,
          overflow: res.overflow,
          glassOk: res.glassOk,
          scriptCount: res.scriptCount,
          badCase: res.badCase,
          leftEdges: res.leftEdges,
          consoleErrors: res.consoleErrors,
          ...(modeDebug ? { docHeight: res.docHeight, debugInfo: res.debugInfo } : {}),
        });
      }
    }
  } finally {
    cdp.close();
    proc.kill("SIGKILL");
  }

  console.table(
    results.map((r) => ({
      id: r.id,
      vp: r.viewport,
      pass: r.ok ? "PASS" : "FAIL",
      h1: r.h1Count,
      overflow: r.overflow,
      glass: r.glassOk,
      script: r.scriptCount,
      badCase: r.badCase.join("; ") || "-",
      errors: r.consoleErrors.length,
    }))
  );

  if (modeDebug) {
    console.log(JSON.stringify(results.map((r) => ({ id: r.id, vp: r.viewport, docHeight: r.docHeight, debugInfo: r.debugInfo })), null, 2));
  }

  if (failures > 0) {
    for (const r of results.filter((x) => !x.ok)) {
      console.error(`FAIL ${r.id} (${r.viewport}):`, {
        h1Count: r.h1Count,
        overflow: r.overflow,
        glassOk: r.glassOk,
        badCase: r.badCase,
        consoleErrors: r.consoleErrors,
      });
    }
    console.error(`\n${failures} check(s) failed.`);
    process.exit(1);
  }
  console.log(`\nAll ${results.length} checks passed! Screenshots saved to qa/screens/`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
