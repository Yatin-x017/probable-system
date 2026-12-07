"use client";

import Link from "next/link";
import { useState } from "react";

export type HobbyItem = {
  id: string;
  title: string;
  meta: string;
  art: "music" | "chess" | "elden" | "type";
  href?: string;
};

function HobbyThumb({ art }: { art: HobbyItem["art"] }) {
  if (art === "music") {
    return (
      <svg className="hobby-index-svg" viewBox="0 0 240 140" aria-hidden="true">
        <defs>
          <linearGradient id="hi-music" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#0C1B3A" />
            <stop offset="0.6" stopColor="#1F56BD" />
            <stop offset="1" stopColor="#4F93E8" />
          </linearGradient>
        </defs>
        <rect width="240" height="140" fill="url(#hi-music)" />
        <circle cx="120" cy="70" r="46" fill="none" stroke="rgba(255,255,255,.32)" strokeWidth="2" />
        <circle cx="120" cy="70" r="34" fill="none" stroke="rgba(143,208,255,.55)" strokeWidth="2" />
        <circle cx="120" cy="70" r="20" fill="#FFD66B" />
        <circle cx="120" cy="70" r="5" fill="#0C1B3A" />
      </svg>
    );
  }
  if (art === "chess") {
    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img className="hobby-index-svg hobby-index-img" src="/media/hobby-chess.jpg" alt="" />
    );
  }
  if (art === "elden") {
    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img className="hobby-index-svg hobby-index-img" src="/media/hobby-elden-ring.jpg" alt="" />
    );
  }
  return (
    <svg className="hobby-index-svg" viewBox="0 0 240 140" aria-hidden="true">
      <rect width="240" height="140" fill="#0C1B3A" />
      <path d="M188 26 98 66 134 76z" fill="#fff" />
      <path d="M188 26 134 76 152 100z" fill="#4F93E8" />
      <path d="M134 76 144 110 152 100z" fill="#FFD66B" />
      <path d="M24 106 C 68 106, 98 84, 128 78" fill="none" stroke="rgba(255,255,255,.4)" strokeWidth="2" />
    </svg>
  );
}

export function HobbiesStrip({ items }: { items: HobbyItem[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="hobbies-editorial-list" role="list">
      {items.map((item, idx) => {
        const isActive = idx === active;
        const inner = (
          <>
            <span className="hobby-index-num">{String(idx + 1).padStart(2, "0")}</span>
            <span className="hobby-index-main">
              <h3>{item.title}</h3>
              <p>{item.meta}</p>
            </span>
            <span className="hobby-index-thumb" aria-hidden="true">
              <HobbyThumb art={item.art} />
            </span>
            <span className="hobby-index-arrow" aria-hidden="true">↗</span>
          </>
        );
        if (item.href) {
          return (
            <Link
              key={item.id}
              href={item.href}
              role="listitem"
              className={`hobby-editorial-row${isActive ? " is-active" : ""}`}
              onMouseEnter={() => setActive(idx)}
              onFocus={() => setActive(idx)}
            >
              {inner}
            </Link>
          );
        }
        return (
          <button
            key={item.id}
            type="button"
            role="listitem"
            aria-pressed={isActive}
            className={`hobby-editorial-row${isActive ? " is-active" : ""}`}
            onMouseEnter={() => setActive(idx)}
            onFocus={() => setActive(idx)}
            onClick={() => setActive(idx)}
          >
            {inner}
          </button>
        );
      })}
    </div>
  );
}
