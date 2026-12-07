"use client";

import { useEffect, useRef } from "react";
import { Plane } from "@/components/site/brand";

export type PlaneVariant = "home" | "work" | "services" | "about" | "contact" | "start";

type Pt = [number, number];
type CubicSeg = [Pt, Pt, Pt, Pt];

type SplineSpec = {
  viewBox: [number, number];
  segs: CubicSeg[];
  restT: number;
  planeSize: number;
  fallbackLeft: string;
  fallbackTop: string;
  fallbackRot: string;
};

const SPLINES: Record<PlaneVariant, SplineSpec> = {
  home: {
    viewBox: [1440, 220],
    segs: [
      [[-20, 198], [260, 210], [520, 160], [820, 110]],
      [[820, 110], [1020, 76], [1180, 88], [1302, 92]],
    ],
    restT: 0.99,
    planeSize: 64,
    fallbackLeft: "90%",
    fallbackTop: "42%",
    fallbackRot: "24deg",
  },
  work: {
    viewBox: [1440, 1200],
    segs: [
      [[1350, 170], [1185, 82], [985, 108], [1015, 192]],
      [[1015, 192], [1052, 298], [1345, 275], [1365, 555]],
      [[1365, 555], [1385, 815], [1115, 830], [1220, 928]],
      [[1220, 928], [1270, 974], [1318, 924], [1348, 888]],
    ],
    restT: 0.985,
    planeSize: 62,
    fallbackLeft: "93%",
    fallbackTop: "74%",
    fallbackRot: "-10deg",
  },
  services: {
    viewBox: [1440, 940],
    segs: [
      [[24, 522], [250, 482], [430, 470], [595, 362]],
      [[595, 362], [770, 248], [885, 165], [1055, 244]],
      [[1055, 244], [1175, 298], [1255, 188], [1306, 112]],
    ],
    restT: 0.99,
    planeSize: 64,
    fallbackLeft: "90%",
    fallbackTop: "12%",
    fallbackRot: "-18deg",
  },
  about: {
    viewBox: [1440, 1050],
    segs: [
      [[78, 632], [218, 702], [405, 642], [512, 508]],
      [[512, 508], [595, 404], [358, 388], [196, 338]],
      [[196, 338], [76, 300], [72, 192], [118, 128]],
    ],
    restT: 0.99,
    planeSize: 58,
    fallbackLeft: "8%",
    fallbackTop: "12%",
    fallbackRot: "-42deg",
  },
  contact: {
    viewBox: [1440, 880],
    segs: [
      [[22, 712], [238, 658], [422, 742], [675, 718]],
      [[675, 718], [965, 690], [1215, 722], [1334, 546]],
    ],
    restT: 0.99,
    planeSize: 64,
    fallbackLeft: "92%",
    fallbackTop: "62%",
    fallbackRot: "-28deg",
  },
  start: {
    viewBox: [1440, 1040],
    segs: [
      [[1392, 118], [1274, 88], [1148, 142], [1192, 232]],
      [[1192, 232], [1246, 342], [1408, 386], [1320, 534]],
      [[1320, 534], [1274, 610], [1272, 694], [1345, 756]],
    ],
    restT: 0.99,
    planeSize: 62,
    fallbackLeft: "93%",
    fallbackTop: "72%",
    fallbackRot: "82deg",
  },
};

function evalCubic(seg: CubicSeg, u: number) {
  const [p0, c1, c2, p1] = seg;
  const inv = 1 - u;
  const inv2 = inv * inv;
  const u2 = u * u;

  const x =
    inv2 * inv * p0[0] +
    3 * inv2 * u * c1[0] +
    3 * inv * u2 * c2[0] +
    u2 * u * p1[0];
  const y =
    inv2 * inv * p0[1] +
    3 * inv2 * u * c1[1] +
    3 * inv * u2 * c2[1] +
    u2 * u * p1[1];

  const dx =
    3 * inv2 * (c1[0] - p0[0]) +
    6 * inv * u * (c2[0] - c1[0]) +
    3 * u2 * (p1[0] - c2[0]);
  const dy =
    3 * inv2 * (c1[1] - p0[1]) +
    6 * inv * u * (c2[1] - c1[1]) +
    3 * u2 * (p1[1] - c2[1]);

  return { x, y, dx, dy };
}

function sampleSpline(segs: CubicSeg[], t: number) {
  const clamped = Math.max(0, Math.min(1, t));
  const scaled = clamped * segs.length;
  const idx = Math.min(segs.length - 1, Math.floor(scaled));
  const u = idx === segs.length - 1 && clamped === 1 ? 1 : scaled - idx;
  return evalCubic(segs[idx], u);
}

export function PaperPlaneFlight({
  variant = "home",
  overlay = false,
}: {
  variant?: PlaneVariant;
  overlay?: boolean;
}) {
  const spec = SPLINES[variant];
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const craftRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const craft = craftRef.current;
    if (!stage || !canvas || !craft) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const [vbW, vbH] = spec.viewBox;

    let stageW = stage.clientWidth || vbW;
    let stageH = stage.clientHeight || vbH;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let visible = true;
    let raf = 0;

    // Smoothed physics state for spring-damped buttery glide along the spline
    const initPt = sampleSpline(spec.segs, spec.restT);
    const cur = {
      t: 0.35,
      x: (initPt.x / vbW) * stageW,
      y: (initPt.y / vbH) * stageH,
      windX: 0,
      windY: 0,
      angle: (Math.atan2(initPt.dy, initPt.dx) * 180) / Math.PI + 34,
      bank: 1,
      pointerX: 0,
      pointerY: 0,
    };

    const syncCanvas = () => {
      stageW = stage.clientWidth || vbW;
      stageH = stage.clientHeight || vbH;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(stageW * dpr);
      canvas.height = Math.round(stageH * dpr);
      canvas.style.width = `${stageW}px`;
      canvas.style.height = `${stageH}px`;
    };

    const drawCalligraphy = (headT: number, headOffsetX = 0, headOffsetY = 0, fadeTail = 0.08) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, stageW, stageH);

      const steps = 160;
      const startT = Math.max(0, headT - 0.88);
      if (headT <= startT + 0.01) return;

      let prevX = 0;
      let prevY = 0;
      let prevW = 0;

      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const t = startT + (headT - startT) * u;
        const sample = sampleSpline(spec.segs, t);
        const sway = u * u * u;
        const px = (sample.x / vbW) * stageW + headOffsetX * sway;
        const py = (sample.y / vbH) * stageH + headOffsetY * sway;

        // Pressure curve: hairline fading tail -> expressive calligraphic belly -> delicate taper into tail of plane
        const speedMag = Math.hypot(sample.dx, sample.dy) || 1;
        const inkPressure = 0.55 + 0.45 * Math.min(1.4, 320 / speedMag);
        const taperHead = u > 0.92 ? (1 - u) / 0.08 : 1;
        const w = Math.max(0.35, Math.pow(u, 1.35) * (overlay ? 6.2 : 7.4) * inkPressure * (0.35 + 0.65 * taperHead));
        const alpha = Math.pow(Math.max(0, u - fadeTail) / (1 - fadeTail), 1.9) * (overlay ? 0.64 : 0.8) * (0.4 + 0.6 * taperHead);

        if (i > 0 && alpha > 0.008) {
          const strokeW = (prevW + w) * 0.5;
          ctx.lineCap = "round";

          // Subtle soft halo glow pass underneath the crisp calligraphy ink
          ctx.beginPath();
          ctx.moveTo(prevX, prevY);
          ctx.lineTo(px, py);
          ctx.lineWidth = strokeW * 1.9;
          ctx.strokeStyle = `rgba(255, 255, 255, ${(alpha * 0.16).toFixed(3)})`;
          ctx.stroke();

          // Crisp primary calligraphy brush stroke
          ctx.beginPath();
          ctx.moveTo(prevX, prevY);
          ctx.lineTo(px, py);
          ctx.lineWidth = strokeW;
          ctx.strokeStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
          ctx.stroke();
        }

        prevX = px;
        prevY = py;
        prevW = w;
      }
    };

    const applyCraft = (x: number, y: number, deg: number, scaleY: number) => {
      // Strictly GPU-accelerated transform; clear CSS top/left offsets once JS mounts
      craft.style.left = "0px";
      craft.style.top = "0px";
      craft.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) translate(-50%, -50%) rotate(${deg.toFixed(2)}deg) scaleY(${scaleY.toFixed(3)})`;
    };

    syncCanvas();

    if (reduce) {
      drawCalligraphy(Math.max(0, spec.restT - 0.012));
      applyCraft((initPt.x / vbW) * stageW, (initPt.y / vbH) * stageH, cur.angle, 1);
      const ro = new ResizeObserver(() => {
        syncCanvas();
        drawCalligraphy(Math.max(0, spec.restT - 0.012));
        applyCraft((initPt.x / vbW) * stageW, (initPt.y / vbH) * stageH, cur.angle, 1);
      });
      ro.observe(stage);
      return () => ro.disconnect();
    }

    const startTime = performance.now();
    const flightDuration = 850;
    let lastTime = startTime;

    const tick = (now: number) => {
      raf = 0;
      if (!visible) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const elapsed = now - startTime;
      const raw = Math.min(1, elapsed / flightDuration);
      // Quartic ease-out for silky flight glide
      const eased = 1 - Math.pow(1 - raw, 4);
      const targetT = 0.35 + (spec.restT - 0.35) * eased;

      const smooth = 1 - Math.exp(-dt * 14);
      cur.t += (targetT - cur.t) * smooth;

      const pt = sampleSpline(spec.segs, cur.t);
      const baseAngle = (Math.atan2(pt.dy, pt.dx) * 180) / Math.PI + 34;

      const timeSec = now * 0.001;
      const settle = raw >= 1 ? 1 : eased;
      const targetWindY = Math.sin(timeSec * 1.85) * 6 * settle + cur.pointerY * 7;
      const targetWindX = Math.cos(timeSec * 1.35) * 4 * settle + cur.pointerX * 9;
      const windBank = Math.sin(timeSec * 1.65) * 3.8 * settle + cur.pointerY * 4.5;

      cur.windX += (targetWindX - cur.windX) * smooth;
      cur.windY += (targetWindY - cur.windY) * smooth;
      cur.x = (pt.x / vbW) * stageW + cur.windX;
      cur.y = (pt.y / vbH) * stageH + cur.windY;

      const targetAngle = baseAngle + windBank;
      // Shortest-angle delta + critically smooth lerp
      let diff = ((targetAngle - cur.angle + 540) % 360) - 180;
      if (Math.abs(diff) < 0.01) diff = 0;
      cur.angle += diff * smooth;

      // Slight aerodynamic wing bank compression when angular velocity is high
      const bankSquash = Math.max(0.84, 1 - Math.min(0.16, Math.abs(diff) * 0.008));
      cur.bank += (bankSquash - cur.bank) * smooth;

      // End the calligraphy brush stroke just behind the plane tail so no needle protrudes ahead of the nose
      drawCalligraphy(Math.max(0, cur.t - 0.012), cur.windX, cur.windY);
      applyCraft(cur.x, cur.y, cur.angle, cur.bank);

      if (visible) raf = requestAnimationFrame(tick);
    };

    const kick = () => {
      if (!raf && visible) {
        lastTime = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    // Snap initial state cleanly to start parameter on mount so it flies forward seamlessly
    const startPt = sampleSpline(spec.segs, 0.35);
    cur.t = 0.35;
    cur.x = (startPt.x / vbW) * stageW;
    cur.y = (startPt.y / vbH) * stageH;
    cur.angle = (Math.atan2(startPt.dy, startPt.dx) * 180) / Math.PI + 34;

    const ro = new ResizeObserver(() => syncCanvas());
    ro.observe(stage);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) kick();
    });
    io.observe(stage);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = stage.getBoundingClientRect();
      cur.pointerX = ((e.clientX - r.left) / (r.width || 1) - 0.5) * 2;
      cur.pointerY = ((e.clientY - r.top) / (r.height || 1) - 0.5) * 2;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    kick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [overlay, spec.restT, spec.segs, spec.viewBox]);

  return (
    <div
      ref={stageRef}
      className={overlay ? `page-plane-overlay plane-var-${variant}` : `plane-flight-band plane-var-${variant}`}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="plane-calligraphy-canvas" />
      <div
        ref={craftRef}
        className="plane-flight-craft-pos"
        style={{
          left: spec.fallbackLeft,
          top: spec.fallbackTop,
          transform: `translate(-50%, -50%) rotate(${spec.fallbackRot})`,
        }}
      >
        <Plane size={spec.planeSize} colors={["#FFFFFF", "#4F93E8", "#0C1B3A"]} />
      </div>
    </div>
  );
}
