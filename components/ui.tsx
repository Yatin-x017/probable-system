import type { ReactNode } from "react";

export function Button({ children, href, variant = "primary", type = "button" }: { children: ReactNode; href?: string; variant?: "primary" | "secondary"; type?: "button" | "submit" }) {
  const className = `button button-${variant}`;
  return href ? <a className={className} href={href}>{children}</a> : <button className={className} type={type}>{children}</button>;
}

export function Chip({ children }: { children: ReactNode }) { return <span className="chip">{children}</span>; }
export function Pill({ children }: { children: ReactNode }) { return <span className="pill">{children}</span>; }
export function GlassCard({ children, className = "" }: { children: ReactNode; className?: string }) { return <article className={`glass-card ${className}`}>{children}</article>; }
export function StatTile({ label, value }: { label: string; value: string }) { return <div className="stat-tile"><span className="stat-label">{label}</span><strong className="stat-value">{value}</strong></div>; }
