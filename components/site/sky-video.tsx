"use client";

import { useEffect, useRef } from "react";

export function SkyVideo({ rate = 0.35 }: { rate?: number }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const syncRate = () => {
      el.defaultPlaybackRate = rate;
      el.playbackRate = rate;
    };
    syncRate();
    el.addEventListener("loadedmetadata", syncRate);
    el.addEventListener("play", syncRate);
    return () => {
      el.removeEventListener("loadedmetadata", syncRate);
      el.removeEventListener("play", syncRate);
    };
  }, [rate]);

  return (
    <video
      ref={ref}
      className="sky-bg-video"
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
    >
      <source src="/media/sky-clouds.mp4" type="video/mp4" />
    </video>
  );
}
