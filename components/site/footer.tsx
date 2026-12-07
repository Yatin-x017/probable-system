"use client";

import Link from "next/link";
import { Plane } from "@/components/site/brand";
import FuzzyCritterFooter, { type FooterColumn, type FooterLink } from "@/components/site/fuzzy-critter-footer";

const YATS_COLUMNS: FooterColumn[] = [
  {
    index: "01",
    title: "crafted work",
    links: [
      { label: "work", href: "/work" },
      { label: "services", href: "/services" },
      { label: "care plans", href: "/care-plans" },
      { label: "about me", href: "/about" },
    ],
  },
  {
    index: "02",
    title: "work together",
    links: [
      { label: "start a project", href: "/start", highlight: true },
      { label: "ask a question", href: "/contact" },
      { label: "off the clock", href: "/hobbies" },
      { label: "client portal", href: "/client/login" },
    ],
  },
  {
    index: "03",
    title: "elsewhere",
    muted: true,
    links: [
      { label: "yatinx017@gmail.com", href: "mailto:yatinx017@gmail.com" },
      { label: "github", href: "https://github.com/Yatin-x017" },
      { label: "studio admin", href: "/studio/login" },
    ],
  },
];

const YATS_LEGAL: FooterLink[] = [
  { label: "privacy", href: "/privacy" },
  { label: "terms", href: "/terms" },
];

export function Footer({ mode = "public" }: { mode?: "public" | "logo" }) {
  if (mode === "logo") {
    return (
      <footer className="site-footer logo-footer">
        <div className="container footer-logo-row">
          <Link className="brand" href="/" aria-label="yats home">
            <Plane size={28} />
            <b>yats</b>
          </Link>
        </div>
      </footer>
    );
  }

  return (
    <FuzzyCritterFooter
      className="site-footer"
      wordmark="yats"
      name="yats"
      tagline="Independent web design, brand craft, and calm digital tools for small businesses."
      columns={YATS_COLUMNS}
      legal={YATS_LEGAL}
      copyright="© 2026 yats · built in India"
      dropLabel="drop them again"
    />
  );
}
