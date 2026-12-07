"use client";

import React, { useEffect, useRef, useState } from "react";

export interface Book {
  title: string;
  color: string;
  textColor: string;
  spineW: number; // spine width in px
  h: number; // book height in px
  rotZ?: number;
  img?: string;
  isMain?: boolean;
  note?: string;
}

export interface BookCarousel3DProps {
  books?: Book[];
  initialIndex?: number;
  onOpenBook?: (index: number, book: Book) => void;
}

const DEFAULT_BOOKS: Book[] = [
  {
    title: "DESIGN & ILLUSTRATION",
    color: "#FFC82C",
    textColor: "#111111",
    spineW: 50,
    h: 320,
    img: "https://cdn.21st.dev/assets/mirror/13/1337c2df55b023426b593e0e6dc69cdd2a792a365a603c839bb031696f01c550.jpg",
    note: "Visual storytelling through restraint and clear hierarchy.",
  },
  {
    title: "Made in North Korea",
    color: "#D661A3",
    textColor: "#ffffff",
    spineW: 26,
    h: 295,
    img: "https://cdn.21st.dev/assets/mirror/06/06defc3f0286eedbe5f21b980f2449eb5e18e877af5801721ec9f08db4f599a7.jpg",
    note: "Everyday ephemera, packaging, and graphic systems observed up close.",
  },
  {
    title: "DESIGN BY ACCIDENT",
    color: "#2E5296",
    textColor: "#ffffff",
    spineW: 66,
    h: 355,
    img: "https://cdn.21st.dev/assets/mirror/ab/abefd6ae4f7b86fe7c2bfaed21a1862f03de9fdfda983ec2efe460cf472a3fa5.jpg",
    note: "Happy constraints and playful material experiments that unlock layout ideas.",
  },
  {
    title: "The Creative Act",
    color: "#E03F35",
    textColor: "#ffffff",
    spineW: 24,
    h: 340,
    rotZ: -2.5,
    img: "https://cdn.21st.dev/assets/mirror/11/11991281bc0fcea8f13b2cc7a2b552e23fbb07e14db66949638329c7da6d8729.jpg",
    note: "Noticing without forcing — patience, craft, and finishing what you start.",
  },
  {
    title: "S M L XL",
    color: "#7C3AED",
    textColor: "#ffffff",
    spineW: 36,
    h: 350,
    img: "https://cdn.21st.dev/assets/mirror/c3/c32758ce3b98179fca69bf1eeaa48389d3f385a01678e0ce2ceccf79b34b4ed2.jpg",
    note: "Scale, rhythm, and editorial density across vastly different canvas sizes.",
  },
  {
    title: "OPTIC",
    color: "#D97706",
    textColor: "#ffffff",
    spineW: 50,
    h: 330,
    img: "https://cdn.21st.dev/assets/mirror/c2/c25bd0d5231182a488a7ab2f178b787fed5d36c3544912075b94d4657e78d06c.jpg",
    note: "Light, depth cues, and perceptual sharpness on screen.",
  },
  {
    title: "DEAD THIRTEEN",
    color: "#FFC82C",
    textColor: "#111111",
    spineW: 26,
    h: 315,
    img: "https://cdn.21st.dev/assets/mirror/2d/2df30dc60d23046c9aacf01637d546fb710061f4c3dce82387ff8f51033a887a.jpg",
    note: "Bold contrast and punchy typographic pacing.",
  },
  {
    title: "VISIBLE SIGNS",
    color: "#192041",
    textColor: "#ffffff",
    spineW: 46,
    h: 350,
    isMain: true,
    img: "https://cdn.21st.dev/assets/mirror/f2/f269f4df939bd42627fdfb9c2ed273ab8ca96a8ef1f67a3ddb633d7baac2ed76.jpg",
    note: "Semiotics for designers — why simple marks communicate faster than paragraphs.",
  },
  {
    title: "THE IDEAL MANUAL OF STYLE",
    color: "#555555",
    textColor: "#e2e8f0",
    spineW: 58,
    h: 360,
    img: "https://cdn.21st.dev/assets/mirror/82/824bf3414918c54790f63452ae5ba1d86329b40cb19a6f936594ebbcd5b05382.jpg",
    note: "Clear writing and plain structure — good interfaces start with plain words.",
  },
  {
    title: "FORM & ILLUSTRATION",
    color: "#EE8EBD",
    textColor: "#111111",
    spineW: 54,
    h: 365,
    img: "https://cdn.21st.dev/assets/mirror/cd/cd6f4679f2d46dbce92233eb72a0cd6914aed7bdb3f188a6e9f3547f027a46dc.jpg",
    note: "Balancing characterful warmth with disciplined grids.",
  },
  {
    title: "DESIGN EMERGENCY",
    color: "#227B36",
    textColor: "#ffffff",
    spineW: 26,
    h: 295,
    img: "https://cdn.21st.dev/assets/mirror/06/06defc3f0286eedbe5f21b980f2449eb5e18e877af5801721ec9f08db4f599a7.jpg",
    note: "Practical optimism — designing tools people actually rely on every day.",
  },
  {
    title: "MINIMAL",
    color: "#0D9488",
    textColor: "#ffffff",
    spineW: 20,
    h: 278,
    img: "https://cdn.21st.dev/assets/mirror/13/1337c2df55b023426b593e0e6dc69cdd2a792a365a603c839bb031696f01c550.jpg",
    note: "Removing noise until only the essential interaction remains.",
  },
  {
    title: "PRINTABLE",
    color: "#95C6EF",
    textColor: "#174391",
    spineW: 46,
    h: 348,
    rotZ: -5,
    img: "https://cdn.21st.dev/assets/mirror/c3/c32758ce3b98179fca69bf1eeaa48389d3f385a01678e0ce2ceccf79b34b4ed2.jpg",
    note: "Tactile print principles translated to glassy digital surfaces.",
  },
];

const OPEN_W = 240;
const GAP = 76;
const smoothstep = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

export default function BookCarousel3D({
  books = DEFAULT_BOOKS,
  initialIndex = 7,
  onOpenBook,
}: BookCarousel3DProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const wrapperRefs = useRef<Array<HTMLDivElement | null>>([]);
  const rafRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [reading, setReading] = useState(false);

  const state = useRef({
    target: initialIndex,
    current: initialIndex,
    dragging: false,
    moved: false,
    startX: 0,
    scrollStart: 0,
    opened: -1,
    openness: new Array(books.length).fill(0),
  });

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const spineWidths = books.map((b) => b.spineW || 40);
    const rotZs = books.map((b) => b.rotZ || 0);
    let lastShownIdx = -1;

    function step() {
      const s = state.current;
      s.current += (s.target - s.current) * 0.085;

      const positions: number[] = [];
      let left = 0;
      for (let i = 0; i < books.length; i++) {
        positions[i] = left;
        const diff = i - s.current;
        const openness = Math.max(0, 1 - Math.abs(diff));
        const eo = smoothstep(openness);
        const w = spineWidths[i] + eo * (OPEN_W - spineWidths[i]);
        left += w + GAP;
      }

      const getCenter = (i: number, prog: number) => {
        const d = i - prog;
        const openness = Math.max(0, 1 - Math.abs(d));
        const eo = smoothstep(openness);
        const w = spineWidths[i] + eo * (OPEN_W - spineWidths[i]);
        return positions[i] + w / 2;
      };

      const prev = Math.max(0, Math.floor(s.current));
      const next = Math.min(books.length - 1, prev + 1);
      const frac = s.current - prev;
      const c1 = getCenter(prev, s.current);
      const c2 = getCenter(next, s.current);
      const cameraX = c1 * (1 - frac) + c2 * frac;

      const nextActiveIdx = Math.max(0, Math.min(books.length - 1, Math.round(s.current)));
      if (nextActiveIdx !== lastShownIdx) {
        lastShownIdx = nextActiveIdx;
        setActiveIndex(nextActiveIdx);
      }

      wrapperRefs.current.forEach((el, i) => {
        if (!el) return;
        const diff = i - s.current;
        const openness = Math.max(0, 1 - Math.abs(diff));
        const eo = smoothstep(openness);

        let x = positions[i] - cameraX + (1 - eo) * (spineWidths[i] / 2);
        let z = eo * 60;
        let y = 0;
        const rotateY = (1 - eo) * 90;
        const zIndex = Math.round(100 - Math.abs(diff) * 10);
        const scale = 1 + eo * 0.04;
        const rotZ = rotZs[i] * (1 - eo);

        // Two-phase reading mode: rise forward, then swing cover open
        const target = s.opened === i ? 1 : 0;
        s.openness[i] += (target - s.openness[i]) * 0.065;
        const cOpen = s.openness[i];

        const riseP = Math.min(1, cOpen * 2);
        const swingP = Math.max(0, (cOpen - 0.5) * 2);
        const easeRise = smoothstep(riseP);
        const easeSwing = smoothstep(swingP);

        x += easeSwing * (OPEN_W / 2);
        z += easeRise * 130;
        y += easeRise * -90;

        el.style.zIndex = String(zIndex);
        el.style.transform = `translateX(${x}px) translateY(${y}px) translateZ(${z}px) scale(${scale}) rotateZ(${rotZ}deg)`;

        const inner = el.querySelector<HTMLElement>(".bc-book");
        if (inner) inner.style.transform = `rotateY(${rotateY}deg)`;

        const hinge = el.querySelector<HTMLElement>(".bc-hinge");
        if (hinge) hinge.style.transform = `translateZ(${spineWidths[i] / 2}px) rotateY(${easeSwing * -140}deg)`;

        const spine = el.querySelector<HTMLElement>(".bc-spine");
        if (spine) spine.style.filter = `brightness(${0.65 + eo * 0.35})`;
      });

      if (progressRef.current && books.length > 1) {
        progressRef.current.style.width = `${(s.current / (books.length - 1)) * 100}%`;
      }
      rafRef.current = requestAnimationFrame(step);
    }
    rafRef.current = requestAnimationFrame(step);

    const clamp = (v: number) => Math.max(0, Math.min(v, books.length - 1));

    // Only capture horizontal/shift wheel so vertical page scroll works normally
    const onWheel = (e: WheelEvent) => {
      if (state.current.opened !== -1) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) {
        e.preventDefault();
        const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
        state.current.target = clamp(state.current.target + delta * 0.008);
      }
    };

    const onMouseDown = (e: MouseEvent) => {
      if (state.current.opened !== -1 || (e.target as HTMLElement).closest("button")) return;
      state.current.dragging = true;
      state.current.moved = false;
      state.current.startX = e.clientX;
      state.current.scrollStart = state.current.target;
    };
    const onMouseMove = (e: MouseEvent) => {
      if (!state.current.dragging || state.current.opened !== -1) return;
      const dx = e.clientX - state.current.startX;
      if (Math.abs(dx) > 6) state.current.moved = true;
      state.current.target = clamp(state.current.scrollStart + dx * -0.01);
    };
    const onMouseUp = () => {
      state.current.dragging = false;
    };

    const onTouchStart = (e: TouchEvent) => {
      if (state.current.opened !== -1) return;
      state.current.dragging = true;
      state.current.moved = false;
      state.current.startX = e.touches[0].clientX;
      state.current.scrollStart = state.current.target;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (!state.current.dragging || state.current.opened !== -1) return;
      const dx = e.touches[0].clientX - state.current.startX;
      if (Math.abs(dx) > 6) state.current.moved = true;
      state.current.target = clamp(state.current.scrollStart + dx * -0.01);
    };
    const onTouchEnd = () => {
      state.current.dragging = false;
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && state.current.opened !== -1) {
        state.current.opened = -1;
        setReading(false);
      }
    };

    stage.addEventListener("wheel", onWheel, { passive: false });
    stage.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    stage.addEventListener("touchstart", onTouchStart, { passive: true });
    stage.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd);
    window.addEventListener("keydown", onKeyDown);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      stage.removeEventListener("wheel", onWheel);
      stage.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      stage.removeEventListener("touchstart", onTouchStart);
      stage.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [books]);

  function stepBy(delta: number) {
    const s = state.current;
    if (s.opened !== -1) {
      s.opened = -1;
      setReading(false);
    }
    const base = Math.round(s.target);
    s.target = Math.max(0, Math.min(books.length - 1, base + delta));
  }

  function handleClick(i: number) {
    const s = state.current;
    if (s.moved) return;
    if (Math.round(s.current) === i) {
      const nextOpen = s.opened === i ? -1 : i;
      s.opened = nextOpen;
      setReading(nextOpen !== -1);
      if (nextOpen !== -1) onOpenBook?.(i, books[i]);
    } else {
      s.opened = -1;
      setReading(false);
      s.target = i;
    }
  }

  function closeReading() {
    state.current.opened = -1;
    setReading(false);
  }

  const activeTitle = books[activeIndex]?.title ?? "";

  return (
    <div ref={stageRef} className="bc-stage glass" role="region" aria-label="books I've read 3d bookshelf">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      <div className="bc-top-bar">
        <span className="bc-hint-pill">
          {reading ? "reading mode · press esc or click close" : "drag, swipe, or click any spine"}
        </span>
      </div>

      <button
        type="button"
        className={`bc-close ${reading ? "visible" : ""}`}
        onClick={closeReading}
        aria-label="close book"
      >
        <div className="bc-close-wrap">
          <span className="bc-line bc-line-1" />
          <span className="bc-line bc-line-2" />
        </div>
      </button>

      <div className={`bc-header ${reading ? "hidden" : ""}`}>
        <p className="bc-title">{activeTitle}</p>
      </div>

      <div className="bc-scene">
        <div ref={trackRef} className="bc-track">
          {books.map((b, i) => {
            const sW = b.spineW || 40;
            return (
              <div
                key={b.title + i}
                ref={(el) => {
                  wrapperRefs.current[i] = el;
                }}
                className="bc-wrapper"
                onClick={() => handleClick(i)}
              >
                <div className="bc-book" style={{ height: `${b.h}px` }}>
                  {/* Front hinge (cover + inside) */}
                  <div className="bc-face bc-hinge" style={{ transform: `translateZ(${sW / 2}px)` }}>
                    <div className="bc-face bc-front" style={{ width: OPEN_W, background: b.color }}>
                      <div className="bc-overlay" />
                      {b.img ? (
                        <img src={b.img} alt={b.title} className="bc-cover-img" draggable={false} />
                      ) : (
                        <div className="bc-cover-text" style={{ color: b.textColor }}>
                          {b.title}
                        </div>
                      )}
                    </div>
                    <div className="bc-face bc-inside" style={{ width: OPEN_W }} />
                  </div>

                  {/* Reading page */}
                  <div className="bc-face bc-page" style={{ transform: `translateZ(${sW / 2 - 1}px)` }}>
                    <div className="bc-page-inner">
                      <div className="bc-page-eyebrow">reading notes</div>
                      <p className="bc-page-title">{b.title}</p>
                      <div className="bc-page-rule" />
                      {b.note ? <p className="bc-page-note">{b.note}</p> : null}
                    </div>
                  </div>

                  <div
                    className="bc-face bc-back"
                    style={{ width: OPEN_W, background: b.color, transform: `rotateY(180deg) translateZ(${sW / 2}px)` }}
                  />

                  <div
                    className="bc-face bc-spine"
                    style={{ width: sW, left: -sW / 2, background: b.isMain ? "#121830" : b.color }}
                  >
                    <div className="bc-spine-text" style={{ color: b.textColor }}>
                      {b.title}
                    </div>
                  </div>

                  <div className="bc-face bc-pages bc-pages-right" style={{ width: sW, left: OPEN_W - sW / 2 }} />
                  <div className="bc-face bc-pages bc-pages-top" style={{ height: sW, top: -sW / 2 }} />
                  <div className="bc-face bc-pages bc-pages-bottom" style={{ height: sW, bottom: -sW / 2 }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bc-controls">
        <button
          type="button"
          className="bc-nav-btn"
          onClick={() => stepBy(-1)}
          aria-label="previous book"
        >
          ←
        </button>
        <div className="bc-progress">
          <div ref={progressRef} className="bc-progress-bar" />
        </div>
        <button
          type="button"
          className="bc-nav-btn"
          onClick={() => stepBy(1)}
          aria-label="next book"
        >
          →
        </button>
      </div>
    </div>
  );
}

const CSS = `
.bc-stage {
  --bc-text: #0C1B3A;
  position: relative;
  width: 100%;
  height: 550px;
  border-radius: 32px;
  overflow: hidden;
  user-select: none;
  -webkit-user-select: none;
  background: linear-gradient(145deg, rgba(255, 255, 255, .44) 0%, rgba(255, 255, 255, .18) 52%, rgba(224, 236, 252, .32) 100%);
  border: 1px solid rgba(255, 255, 255, .78);
  -webkit-backdrop-filter: blur(36px) saturate(1.9) brightness(1.06);
  backdrop-filter: blur(36px) saturate(1.9) brightness(1.06);
  box-shadow: inset 0 1.5px 1px rgba(255, 255, 255, .94), inset 0 -1px 2px rgba(79, 147, 232, .22), inset 0 0 0 1px rgba(255, 255, 255, .32), 0 18px 44px -10px rgba(12, 27, 58, .22);
}

.bc-top-bar {
  position: absolute;
  top: 20px;
  left: 24px;
  z-index: 25;
  pointer-events: none;
}

.bc-hint-pill {
  display: inline-flex;
  align-items: center;
  height: 32px;
  padding: 0 14px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  color: #0C1B3A;
  background: rgba(255, 255, 255, .64);
  border: 1px solid rgba(255, 255, 255, .86);
  -webkit-backdrop-filter: blur(16px);
  backdrop-filter: blur(16px);
}

.bc-header {
  position: absolute;
  top: 66px;
  left: 0;
  width: 100%;
  text-align: center;
  z-index: 20;
  pointer-events: none;
  padding: 0 16px;
  transition: opacity 0.45s ease, transform 0.45s ease;
}
.bc-header.hidden { opacity: 0; transform: translateY(-8px); }
.bc-title {
  font-family: var(--font-manrope), 'Manrope', sans-serif;
  font-size: 13px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 2.8px;
  margin: 0;
  color: var(--bc-text);
}

.bc-close {
  position: absolute;
  top: 18px;
  right: 20px;
  width: 40px;
  height: 40px;
  border: 1px solid rgba(255, 255, 255, .82);
  border-radius: 50%;
  background: rgba(255, 255, 255, .72);
  -webkit-backdrop-filter: blur(16px);
  backdrop-filter: blur(16px);
  cursor: pointer;
  z-index: 30;
  opacity: 0;
  pointer-events: none;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: opacity 0.35s ease, transform 0.35s ease, background 0.2s ease;
}
.bc-close:hover { transform: scale(1.08); background: rgba(255, 255, 255, .94); }
.bc-close.visible { opacity: 1; pointer-events: auto; }
.bc-close-wrap { position: relative; width: 14px; height: 14px; }
.bc-line {
  position: absolute;
  top: 50%;
  left: 0;
  width: 100%;
  height: 1.5px;
  background: #0C1B3A;
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
.bc-close.visible .bc-line-1 { transform: translateY(-50%) rotate(45deg); }
.bc-close.visible .bc-line-2 { transform: translateY(-50%) rotate(-45deg); }
.bc-close:hover .bc-line-1  { transform: translateY(-50%) rotate(135deg); }
.bc-close:hover .bc-line-2  { transform: translateY(-50%) rotate(45deg); }

.bc-scene {
  position: absolute;
  inset: 0;
  perspective: 3000px;
  overflow: hidden;
  cursor: grab;
}
.bc-scene:active { cursor: grabbing; }
.bc-track {
  position: absolute;
  bottom: 74px;
  left: 50%;
  transform-style: preserve-3d;
  will-change: transform;
}

.bc-wrapper {
  position: absolute;
  bottom: 0;
  transform-style: preserve-3d;
  will-change: transform;
  cursor: pointer;
}
.bc-book {
  position: relative;
  width: 240px;
  transform-style: preserve-3d;
  transform-origin: left center;
}

.bc-face {
  position: absolute;
  backface-visibility: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.bc-hinge {
  position: absolute;
  width: 240px;
  height: 100%;
  top: 0;
  left: 0;
  transform-origin: left center;
  transform-style: preserve-3d;
  will-change: transform;
}
.bc-front { width: 100%; height: 100%; top: 0; left: 0; }
.bc-inside {
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  background: #e9eff8;
  transform: rotateY(180deg) translateZ(1px);
  background-image: linear-gradient(to right, rgba(12, 27, 58, 0.16) 0%, rgba(12, 27, 58, 0) 12%);
}
.bc-page {
  width: 236px;
  height: calc(100% - 4px);
  top: 2px;
  left: 2px;
  background: #fdfeff;
  box-sizing: border-box;
  box-shadow: inset -5px 0 10px rgba(12, 27, 58, 0.03);
  border-radius: 1px 3px 3px 1px;
}
.bc-page-inner { text-align: center; padding: 20px; }
.bc-page-eyebrow {
  font-family: var(--font-manrope), 'Manrope', sans-serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: #4F93E8;
  margin-bottom: 12px;
}
.bc-page-title {
  font-family: var(--font-manrope), 'Manrope', sans-serif;
  font-size: 17px;
  font-weight: 700;
  letter-spacing: 1.4px;
  text-transform: uppercase;
  color: #0C1B3A;
  margin: 0;
  line-height: 1.35;
}
.bc-page-rule { width: 22px; height: 1.5px; background: #1F56BD; margin: 16px auto 14px; }
.bc-page-note {
  font-family: var(--font-manrope), 'Manrope', sans-serif;
  font-size: 12px;
  line-height: 1.5;
  color: #33425f;
  margin: 0;
}

.bc-overlay {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(to right, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 10%, rgba(0,0,0,0.1) 95%, rgba(0,0,0,0.2) 100%);
}
.bc-cover-img { width: 100%; height: 100%; object-fit: cover; display: block; max-width: none; }
.bc-cover-text {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  box-sizing: border-box;
  font-family: var(--font-manrope), 'Manrope', sans-serif;
  font-size: 20px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  line-height: 1.4;
  text-align: center;
}

.bc-back { width: 240px; height: 100%; top: 0; left: 0; }

.bc-spine {
  width: 40px;
  height: 100%;
  top: 0;
  left: -20px;
  transform: rotateY(-90deg);
  box-shadow: inset 5px 0 10px rgba(255,255,255,0.2), inset -5px 0 10px rgba(0,0,0,0.3);
  border-right: 1px solid rgba(0,0,0,0.1);
}
.bc-spine-text {
  writing-mode: vertical-rl;
  text-orientation: mixed;
  transform: rotate(180deg);
  font-family: var(--font-manrope), 'Manrope', sans-serif;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
  white-space: nowrap;
  padding: 20px 0;
  width: 100%;
  text-align: center;
  display: flex;
  align-items: center;
  gap: 15px;
}

.bc-pages {
  background: #f4f7fc;
  background-image: repeating-linear-gradient(to right, transparent, transparent 2px, rgba(12, 27, 58, 0.06) 2px, rgba(12, 27, 58, 0.06) 3px);
}
.bc-pages-right  { width: 40px; height: 100%; top: 0; left: 220px; transform: rotateY(90deg); }
.bc-pages-top    {
  width: 240px; height: 40px; left: 0; top: -20px; transform: rotateX(90deg);
  background-image: repeating-linear-gradient(to bottom, transparent, transparent 2px, rgba(12, 27, 58, 0.06) 2px, rgba(12, 27, 58, 0.06) 3px);
}
.bc-pages-bottom {
  width: 240px; height: 40px; left: 0; bottom: -20px; transform: rotateX(-90deg);
  background-image: repeating-linear-gradient(to bottom, transparent, transparent 2px, rgba(12, 27, 58, 0.06) 2px, rgba(12, 27, 58, 0.06) 3px);
  box-shadow: 0 0 15px 5px rgba(12, 27, 58, 0.16);
}

.bc-controls {
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 14px;
  z-index: 25;
}

.bc-nav-btn {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, .86);
  background: rgba(255, 255, 255, .64);
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);
  color: #0C1B3A;
  font-size: 14px;
  font-weight: 800;
  cursor: pointer;
  display: grid;
  place-items: center;
  transition: transform .18s ease, background .18s ease;
}
.bc-nav-btn:hover { transform: scale(1.08); background: rgba(255, 255, 255, .92); }

.bc-progress {
  width: 180px;
  height: 3px;
  border-radius: 999px;
  background: rgba(12, 27, 58, 0.16);
  overflow: hidden;
}
.bc-progress-bar {
  height: 100%;
  width: 0%;
  border-radius: 999px;
  background: #0C1B3A;
  will-change: width;
}

@media (max-width: 900px) {
  .bc-progress { width: 120px; }
}
@media (max-width: 600px) {
  .bc-stage { height: 480px; border-radius: 24px; }
  .bc-track { bottom: 68px; }
  .bc-scene { perspective: 2000px; }
  .bc-top-bar { top: 14px; left: 14px; }
  .bc-header { top: 56px; }
}
@media (prefers-reduced-motion: reduce) {
  .bc-book, .bc-hinge, .bc-header, .bc-close, .bc-line { transition: none !important; }
}
`;
