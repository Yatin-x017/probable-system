import Link from "next/link";
import { PageFrame, PageIntro } from "@/components/site/page-frame";
import { ScriptLine } from "@/components/site/brand";
import { getForcedState } from "@/lib/forced-state";

export default async function QuotePage({
  params,
  searchParams,
}: {
  params: Promise<{ ref: string }>;
  searchParams: Promise<{ state?: string }>;
}) {
  const [{ ref }, state] = await Promise.all([params, getForcedState(searchParams)]);

  if (state === "expired") {
    return (
      <PageFrame>
        <section className="system-page">
          <div className="status-orb" aria-hidden="true">
            <svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="#0C1B3A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="8.5" />
              <path d="M12 7.5V12l3 2" />
            </svg>
          </div>
          <ScriptLine>time ran out</ScriptLine>
          <h1>this quote has expired</h1>
          <p className="lead">Quotes stay open for 14 days. Ask and I will send a fresh one.</p>
          <div className="glass-card status-list">
            <div className="status-row"><span>quote</span><b>{ref}</b></div>
            <div className="status-row"><span>expired on</span><b>15 Nov 2026</b></div>
            <div className="status-row"><span>was</span><b>₹ 25,000 website deposit</b></div>
          </div>
          <div className="hero-actions">
            <Link className="button button-primary" href="/contact">request a new quote</Link>
            <Link className="button button-secondary" href="/">back to home</Link>
          </div>
        </section>
      </PageFrame>
    );
  }

  return (
    <PageFrame>
      <div className="page-content narrow-page" style={{ textAlign: "center" }}>
        <PageIntro
          size="h2"
          script="almost there"
          title="your quote"
          subtitle={`quote ${ref} · valid until 11 Dec 2026`}
        />
        <div className="glass-card status-list" style={{ marginInline: "auto" }}>
          <div className="status-row"><span>website design and build</span><b>₹ 35,000</b></div>
          <div className="status-row"><span>brand kit</span><b>₹ 15,000</b></div>
          <div className="status-row"><span>monthly care (optional)</span><b>₹ 2,500 / month</b></div>
          <div className="status-row"><span>deposit due now</span><b>₹ 25,000</b></div>
        </div>
        <div className="hero-actions actions-center">
          <Link className="button button-primary" href={`/checkout/${ref}`}>
            accept and pay ₹ 25,000
          </Link>
          <Link className="button button-secondary" href="/contact">
            ask a question
          </Link>
        </div>
      </div>
    </PageFrame>
  );
}
