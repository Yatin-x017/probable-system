import type { ReactNode } from "react";
import { SkyVideo } from "@/components/site/sky-video";

export function Plane({
  size = 30,
  colors = ["#8FD0FF", "#4F93E8", "#1F56BD"],
}: {
  size?: number;
  colors?: [string, string, string];
}) {
  return (
    <svg
      width={size}
      height={Math.round(size * 0.94)}
      viewBox="0 0 75 70"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M73.5 1L.8 32.7 28.6 40z" fill={colors[0]} />
      <path d="M73.5 1L28.6 40l14.1 19.5z" fill={colors[1]} />
      <path d="M28.6 40l8.1 28.5 6-9z" fill={colors[2]} />
    </svg>
  );
}

export function ScriptLine({
  children,
  size = "page",
  tone = "light",
}: {
  children: ReactNode;
  size?: "home" | "page" | "studio";
  tone?: "light" | "dark";
}) {
  return (
    <p className={`script-line script-${size}${tone === "dark" ? " script-dark" : ""}`}>
      {children}
    </p>
  );
}

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`container ${className}`}>{children}</div>;
}

export function BackgroundScene() {
  return (
    <>
      <div className="background-scene" aria-hidden="true">
        <SkyVideo rate={0.35} />
        <div className="sky-video-wash" />
        <div className="sky-drift-sheen" />
        <i className="scene-orb scene-orb-one" />
        <i className="scene-orb scene-orb-two" />
        <i className="scene-orb scene-orb-three" />
        <i className="scene-orb scene-orb-four" />
        <div className="sky-cloud sky-cloud-1" />
        <div className="sky-cloud sky-cloud-2" />
        <div className="sky-cloud sky-cloud-3" />
        <div className="sky-cloud sky-cloud-4" />
        <i className="scene-ring scene-ring-one" />
        <i className="scene-ring scene-ring-two" />
        <i className="scene-vignette" />
      </div>
      <div className="viewport-vignette" aria-hidden="true" />
    </>
  );
}
