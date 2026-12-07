"use client";

import { useEffect, useRef } from "react";

type Dot = {
  ox: number;
  oy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseColor: [number, number, number];
  r: number;
};

const FACET_COLORS: Record<number, [number, number, number]> = {
  1: [79, 147, 232], // #4F93E8 open sky
  2: [31, 86, 189],  // #1F56BD deep sky
  3: [12, 27, 58],   // #0C1B3A night
  4: [31, 86, 189],  // #1F56BD wordmark
};

function pointInTri(
  px: number,
  py: number,
  ax: number,
  ay: number,
  bx: number,
  by: number,
  cx: number,
  cy: number
) {
  const v0x = cx - ax;
  const v0y = cy - ay;
  const v1x = bx - ax;
  const v1y = by - ay;
  const v2x = px - ax;
  const v2y = py - ay;
  const dot00 = v0x * v0x + v0y * v0y;
  const dot01 = v0x * v1x + v0y * v1y;
  const dot02 = v0x * v2x + v0y * v2y;
  const dot11 = v1x * v1x + v1y * v1y;
  const dot12 = v1x * v2x + v1y * v2y;
  const inv = 1 / (dot00 * dot11 - dot01 * dot01 || 1);
  const u = (dot11 * dot02 - dot01 * dot12) * inv;
  const v = (dot00 * dot12 - dot01 * dot02) * inv;
  return u >= 0 && v >= 0 && u + v <= 1;
}

export function FooterDots() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let dots: Dot[] = [];
    let raf = 0;
    let visible = true;
    const pointer = { x: -9999, y: -9999, active: false };

    function buildDots() {
      if (!wrap || !canvas || !ctx) return;
      width = wrap.clientWidth;
      if (width <= 0) return;
      const isCompact = width < 640;
      const padX = isCompact ? 16 : 36;
      const targetSpan = Math.max(260, width - padX * 2);

      // Measure "yats" at 100px to solve exact full-width scale dynamically
      const probe = document.createElement("canvas");
      const pctx = probe.getContext("2d");
      if (!pctx) return;
      pctx.font = "800 100px Manrope, system-ui, sans-serif";
      const unitTextW = pctx.measureText("yats").width || 205;
      const planeRatio = 0.68;
      const gapRatio = 0.16;
      const fontSize = Math.min(540, targetSpan / (planeRatio + gapRatio + unitTextW / 100));

      const planeSize = fontSize * planeRatio;
      const gap = fontSize * gapRatio;
      height = Math.max(isCompact ? 134 : 290, Math.round(fontSize * 0.98));

      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      // Offscreen rasterizer for the expanded paper plane + lowercase "yats" wordmark
      const off = document.createElement("canvas");
      off.width = width;
      off.height = height;
      const octx = off.getContext("2d");
      if (!octx) return;

      octx.font = `800 ${fontSize}px Manrope, system-ui, sans-serif`;
      const textWidth = octx.measureText("yats").width;
      const totalWidth = planeSize + gap + textWidth;
      const startX = Math.max(padX, (width - totalWidth) / 2);
      const planeTop = (height - planeSize * 0.92) / 2;
      const scale = planeSize / 75;

      // Draw wordmark into offscreen alpha mask
      octx.fillStyle = "#1F56BD";
      octx.textBaseline = "middle";
      octx.fillText("yats", startX + planeSize + gap, height / 2);
      const img = octx.getImageData(0, 0, width, height).data;

      const step = isCompact ? 5 : Math.max(8, Math.round(width / 155));
      const radius = isCompact ? 2.0 : step * 0.37;
      const nextDots: Dot[] = [];

      // Plane facet triangles in screen coordinates
      const px = (vx: number) => startX + vx * scale;
      const py = (vy: number) => planeTop + vy * scale;

      for (let y = step; y < height - step / 2; y += step) {
        for (let x = step; x < width - step / 2; x += step) {
          let facet = 0;
          if (pointInTri(x, y, px(73.5), py(1), px(0.8), py(32.7), px(28.6), py(40))) facet = 1;
          else if (pointInTri(x, y, px(73.5), py(1), px(28.6), py(40), px(42.7), py(59.5))) facet = 2;
          else if (pointInTri(x, y, px(28.6), py(40), px(36.7), py(68.5), px(42.7), py(59.5))) facet = 3;
          else {
            const idx = (Math.round(y) * width + Math.round(x)) * 4 + 3;
            if (img[idx] > 110) facet = 4;
          }

          if (facet > 0) {
            let color = FACET_COLORS[facet];
            if (facet === 4) {
              // Crisp vertical atmospheric blue gradient (#3F88E8 -> #194CB0) for high contrast on both desktop & mobile
              const t = Math.min(1, Math.max(0, y / height));
              color = [
                Math.round(63 + (25 - 63) * t),
                Math.round(136 + (76 - 136) * t),
                Math.round(232 + (176 - 232) * t),
              ];
            }
            nextDots.push({
              ox: x,
              oy: y,
              x,
              y,
              vx: 0,
              vy: 0,
              baseColor: color,
              r: radius,
            });
          }
        }
      }
      dots = nextDots;
    }

    function drawFrame() {
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const influence = width < 640 ? 74 : 108;
      let moving = false;

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        let heat = 0;

        if (!reduceMotion && pointer.active) {
          const dx = d.x - pointer.x;
          const dy = d.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < influence && dist > 0.01) {
            const force = Math.pow(1 - dist / influence, 1.5) * 14;
            d.vx += (dx / dist) * force;
            d.vy += (dy / dist) * force;
          }
        }

        if (!reduceMotion) {
          d.vx += (d.ox - d.x) * 0.14;
          d.vy += (d.oy - d.y) * 0.14;
          d.vx *= 0.78;
          d.vy *= 0.78;
          d.x += d.vx;
          d.y += d.vy;
          const disp = Math.hypot(d.x - d.ox, d.y - d.oy);
          if (disp > 0.12 || Math.abs(d.vx) > 0.08 || Math.abs(d.vy) > 0.08) moving = true;
          heat = Math.min(1, disp / 26);
        }

        const [r0, g0, b0] = d.baseColor;
        // Blend smoothly toward yats Sun (#FFD66B) + Night (#0C1B3A) rim on displacement
        const r = Math.round(r0 + (255 - r0) * heat * 0.72);
        const g = Math.round(g0 + (182 - g0) * heat * 0.65);
        const b = Math.round(b0 + (92 - b0) * heat * 0.65);

        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r + heat * 0.65, 0, Math.PI * 2);
        ctx.fill();
      }

      if (visible && !reduceMotion && (pointer.active || moving)) {
        raf = requestAnimationFrame(drawFrame);
      } else {
        raf = 0;
      }
    }

    function kick() {
      if (!raf && visible) raf = requestAnimationFrame(drawFrame);
    }

    buildDots();
    drawFrame();

    const ro = new ResizeObserver(() => {
      buildDots();
      drawFrame();
    });
    ro.observe(wrap);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) kick();
    });
    io.observe(wrap);

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
      kick();
    };
    const onLeave = () => {
      pointer.active = false;
      kick();
    };

    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerdown", onMove);
    canvas.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerdown", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className="footer-dots-wrap"
      role="img"
      aria-label="yats paper plane and wordmark in interactive halftone dots"
    >
      <canvas ref={canvasRef} className="footer-dots-canvas" />
    </div>
  );
}
