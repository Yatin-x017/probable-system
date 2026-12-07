import type { ReactNode } from "react";
import Link from "next/link";
import { Footer } from "@/components/site/footer";
import { Nav } from "@/components/site/nav";
import { ScriptLine } from "@/components/site/brand";
import { CookieNote } from "@/components/site/cookie-note";

export function PageFrame({
  children,
  active,
  footer = "public",
  nav = "public",
  projectId,
  forceCookie = false,
  showCookie = true,
}: {
  children: ReactNode;
  active?: string;
  footer?: "public" | "logo" | false;
  nav?: "public" | "client" | false;
  projectId?: string;
  forceCookie?: boolean;
  showCookie?: boolean;
}) {
  return (
    <main className="page-shell">
      <div className="scroll-edge-top" aria-hidden="true" />
      {nav !== false && <Nav active={active} mode={nav} projectId={projectId} />}
      {children}
      {footer !== false && <Footer mode={footer === "logo" ? "logo" : "public"} />}
      <div className="scroll-edge-bottom" aria-hidden="true" />
      {(forceCookie || (nav === "public" && showCookie)) && <CookieNote forceOpen={forceCookie} />}
    </main>
  );
}

export function PageIntro({
  script,
  title,
  subtitle,
  align = "center",
  tone = "light",
  size = "display",
}: {
  script?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  tone?: "light" | "dark";
  size?: "display" | "h2";
}) {
  return (
    <header className={`page-intro${align === "left" ? " page-intro-left" : ""}${tone === "dark" ? " page-intro-dark" : ""}${size === "h2" ? " page-intro-h2" : ""}`}>
      {script && <ScriptLine>{script}</ScriptLine>}
      <h1>{title}</h1>
      {subtitle && <p className="lead">{subtitle}</p>}
    </header>
  );
}

export function Actions({
  primary = "start a project",
  primaryHref = "/start",
  secondary = "see my work",
  secondaryHref = "/work",
  align = "left",
}: {
  primary?: string;
  primaryHref?: string;
  secondary?: string;
  secondaryHref?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={`hero-actions${align === "center" ? " actions-center" : ""}`}>
      <Link className="button button-primary" href={primaryHref}>
        {primary}
      </Link>
      <Link className="button button-secondary" href={secondaryHref}>
        {secondary}
      </Link>
    </div>
  );
}
