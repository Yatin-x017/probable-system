import Link from "next/link";
import { PageFrame } from "@/components/site/page-frame";
import { ScriptLine } from "@/components/site/brand";
import { getForcedState } from "@/lib/forced-state";

export default async function ReceiptPage({
  params,
  searchParams,
}: {
  params: Promise<{ ref: string }>;
  searchParams: Promise<{ state?: string }>;
}) {
  const [{ ref }, state] = await Promise.all([params, getForcedState(searchParams)]);

  if (state === "delayed") {
    return (
      <PageFrame>
        <section className="system-page">
          <div className="status-orb" aria-hidden="true">
            <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="#0C1B3A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="8.5" />
              <path d="M12 7.5V12l3 2" />
            </svg>
          </div>
          <ScriptLine>still confirming</ScriptLine>
          <h1>receipt delayed</h1>
          <p className="lead">
            Your bank is still confirming the transfer for {ref}. A receipt email arrives automatically once settled.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href={`/receipt/${ref}`}>refresh status</Link>
            <Link className="button button-secondary" href="/contact">contact me</Link>
          </div>
        </section>
      </PageFrame>
    );
  }

  return (
    <PageFrame>
      <div className="page-content narrow-page" style={{ textAlign: "center" }}>
        <ScriptLine>payment record</ScriptLine>
        <h1 style={{ fontSize: "clamp(48px, 7vw, 84px)", color: "#fff" }}>receipt</h1>
        <p className="lead" style={{ marginInline: "auto", marginTop: "10px" }}>
          official payment record for your deposit.
        </p>

        <div className="glass-card status-list" style={{ marginInline: "auto" }}>
          <div className="status-row">
            <span>paid to</span>
            <b>yats · website deposit</b>
          </div>
          <div className="status-row">
            <span>reference</span>
            <b>{ref}</b>
          </div>
          <div className="status-row">
            <span>amount</span>
            <b>₹ 25,000</b>
          </div>
          <div className="status-row">
            <span>date</span>
            <b>27 Nov 2026</b>
          </div>
          <div className="status-row">
            <span>status</span>
            <span className="chip chip-blue">paid</span>
          </div>
        </div>

        <div className="hero-actions actions-center">
          <Link className="button button-primary" href="/client/project-001">open project portal</Link>
          <Link className="button button-secondary" href="/">back to home</Link>
        </div>
      </div>
    </PageFrame>
  );
}
