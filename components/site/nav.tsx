"use client";

import { useEffect, useId, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Plane } from "@/components/site/brand";
import { LiquidNavbar, NimbusIcons, type LiquidNavItem } from "@/components/site/liquid-navbar";

const PUBLIC_ITEMS: LiquidNavItem[] = [
  { label: "home", href: "/", icon: NimbusIcons.home, fx: "glow" },
  { label: "work", href: "/work", icon: NimbusIcons.work, fx: "spin" },
  { label: "services", href: "/services", icon: NimbusIcons.plane, fx: "plane" },
  { label: "sign in", href: "/client/login", icon: NimbusIcons.user, fx: "wave" },
];

const PUBLIC_DRAWER_LINKS = [
  { label: "home", href: "/" },
  { label: "work", href: "/work" },
  { label: "services", href: "/services" },
  { label: "about", href: "/about" },
  { label: "hobbies", href: "/hobbies" },
  { label: "care plans", href: "/care-plans" },
  { label: "contact", href: "/contact" },
];

export function Nav({
  active,
  mode = "public",
  projectId = "project-001",
}: {
  active?: string;
  mode?: "public" | "client";
  projectId?: string;
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [hideForFooter, setHideForFooter] = useState(false);
  const drawerId = `yats-nav-drawer-${useId().replace(/:/g, "")}`;
  const pathname = usePathname();

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    const checkFooterCollision = () => {
      const footer = document.querySelector("footer.site-footer, footer.fcf-root");
      if (!footer) {
        setHideForFooter(false);
        return;
      }
      const rect = footer.getBoundingClientRect();
      // Step aside gracefully before the footer nav headings cross under the sticky top navbar band
      setHideForFooter(rect.top <= 118);
    };
    checkFooterCollision();
    window.addEventListener("scroll", checkFooterCollision, { passive: true });
    window.addEventListener("resize", checkFooterCollision);
    return () => {
      window.removeEventListener("scroll", checkFooterCollision);
      window.removeEventListener("resize", checkFooterCollision);
    };
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawerOpen]);

  const clientItems: LiquidNavItem[] = [
    { label: "progress", href: `/client/${projectId}`, icon: NimbusIcons.plane, fx: "plane" },
    { label: "what you get", href: `/client/${projectId}/deliverables`, icon: NimbusIcons.work, fx: "spin" },
    { label: "invoices", href: `/client/${projectId}#invoices`, icon: NimbusIcons.drop, fx: "drop" },
    { label: "help", href: "/contact", icon: NimbusIcons.user, fx: "wave" },
  ];

  const links = mode === "client" ? clientItems : PUBLIC_ITEMS;
  const activeIdx = active ? links.findIndex((item) => item.label === active) : -1;
  const drawerLinks = mode === "client" ? clientItems : PUBLIC_DRAWER_LINKS;

  const isClearForFooter = hideForFooter && !drawerOpen;

  return (
    <div className={`nav-wrap${isClearForFooter ? " is-footer-clear" : ""}`}>
      <LiquidNavbar
        fullBar
        className="site-nav"
        ariaLabel={mode === "client" ? "client navigation" : "main navigation"}
        items={links}
        active={activeIdx}
        tone="light"
        compact={false}
        leading={
          <>
            <Link className="brand" href={mode === "client" ? `/client/${projectId}` : "/"} aria-label="yats home">
              <Plane />
              <b>yats</b>
            </Link>
            <span className="nav-spacer" />
          </>
        }
        trailing={
          <>
            <span className="nav-spacer nav-spacer-end" />
            <div className="nav-end-actions">
              <button
                type="button"
                className="nav-drawer-btn"
                aria-expanded={drawerOpen}
                aria-controls={drawerId}
                aria-label={drawerOpen ? "close menu drawer" : "open menu drawer"}
                onClick={() => setDrawerOpen((v) => !v)}
              >
                <span className={`hamburger-lines${drawerOpen ? " is-open" : ""}`} aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
              </button>
            </div>
          </>
        }
      />

      {drawerOpen && (
        <>
          <div
            className="nav-drawer-backdrop"
            aria-hidden="true"
            onClick={() => setDrawerOpen(false)}
          />
          <aside
            id={drawerId}
            className="nav-drawer glass"
            aria-label="menu drawer"
          >
            <div className="nav-drawer-section">
              <p className="nav-drawer-eyebrow">navigate</p>
              <nav className="nav-drawer-links">
                {drawerLinks.map((link) => (
                  <Link
                    key={(link.href ?? "") + link.label}
                    href={link.href ?? "/"}
                    aria-current={active === link.label ? "page" : undefined}
                    className={`nav-drawer-link${active === link.label ? " active" : ""}`}
                    onClick={() => setDrawerOpen(false)}
                  >
                    <span>{link.label}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                ))}
              </nav>
            </div>

            <div className="nav-drawer-actions">
              <Link
                className="button button-primary nav-drawer-primary"
                href="/start"
                onClick={() => setDrawerOpen(false)}
              >
                start a project ↗
              </Link>
              <div className="nav-drawer-secondary-row">
                <Link
                  className="button button-secondary button-compact"
                  href="/client/login"
                  onClick={() => setDrawerOpen(false)}
                >
                  client sign in
                </Link>
                <Link
                  className="button button-secondary button-compact"
                  href="/studio/login"
                  onClick={() => setDrawerOpen(false)}
                >
                  studio
                </Link>
              </div>
            </div>
          </aside>
        </>
      )}
    </div>
  );
}
