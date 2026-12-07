import Link from "next/link";
import { PageFrame, PageIntro } from "@/components/site/page-frame";
import { GlassCard } from "@/components/ui";

const items = [
  { thumb: "your website", chip: "in build", chipTone: "", title: "your website", desc: "your live site, built to the design you approved.", cta: "see preview", href: "/work/dr-telecommunication" },
  { thumb: "brand book", chip: "ready", chipTone: "chip-blue", title: "brand book", desc: "logo, colours, type and how to use them. a pdf you keep.", cta: "download pdf", href: "#brand-book" },
  { thumb: "logo files", chip: "ready", chipTone: "chip-blue", title: "logo files", desc: "svg and png, in every variant.", cta: "download files", href: "#logo-files" },
  { thumb: "design renders", chip: "ready", chipTone: "chip-blue", title: "design renders", desc: "see each page before it is built.", cta: "view renders", href: "#renders" },
  { thumb: "invoices and receipts", chip: "deposit paid", chipTone: "chip-light", title: "invoices and receipts", desc: "your deposit receipt and the balance invoice.", cta: "view invoices", href: "/receipt/demo" },
  { thumb: "handover and care", chip: "at launch", chipTone: "chip-light", title: "handover and care", desc: "logins, a short guide and optional monthly care.", cta: "learn more", href: "/care-plans" },
];

export default async function ClientDeliverablesPage({
  params,
}: {
  params: Promise<{ project: string }>;
}) {
  const { project } = await params;

  return (
    <PageFrame nav="client" active="what you get" projectId={project} footer="logo">
      <div className="page-content">
        <PageIntro
          tone="dark"
          size="h2"
          script="everything in the box"
          title="what you get"
          subtitle="what is included in your project, and where to find it."
        />

        <div className="deliverables-grid">
          {items.map((item) => (
            <GlassCard key={item.title} className="deliverable-card">
              <div className="deliverable-thumb">{item.thumb}</div>
              <div>
                <span className={`chip ${item.chipTone}`}>{item.chip}</span>
              </div>
              <h2 style={{ fontSize: "24px", margin: "4px 0 0" }}>{item.title}</h2>
              <p style={{ flex: 1, fontSize: "15px" }}>{item.desc}</p>
              <Link className="button button-secondary button-compact" href={item.href}>
                {item.cta}
              </Link>
            </GlassCard>
          ))}
        </div>

        <div className="hero-actions actions-center" style={{ marginTop: "36px" }}>
          <Link className="button button-primary" href="/contact">
            message yatin
          </Link>
          <Link className="button button-secondary" href={`/client/${project}`}>
            back to progress
          </Link>
        </div>
      </div>
    </PageFrame>
  );
}
