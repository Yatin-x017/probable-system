import Link from "next/link";
import { PageFrame } from "@/components/site/page-frame";
import { ScriptLine } from "@/components/site/brand";
import { GlassCard } from "@/components/ui";

const steps = [
  ["kickoff call", "Within 24–48 hours."],
  ["scope and quote signed off", "Everything agreed in writing."],
  ["design render shared", "You see it before it is built."],
];

export default function ThanksPage() {
  return (
    <PageFrame showCookie={false}>
      <section className="system-page" style={{ maxWidth: "1100px" }}>
        <div className="status-orb blue" aria-hidden="true">
          <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="m5.5 12.5 4.2 4.2L18.5 7.8" />
          </svg>
        </div>
        <ScriptLine>thank you</ScriptLine>
        <h1>deposit received</h1>

        <div className="two-col-cards">
          <GlassCard>
            <h2>receipt</h2>
            <div className="status-row"><span>paid to</span><b>yats · website deposit</b></div>
            <div className="status-row"><span>amount</span><b>₹ 25,000</b></div>
            <div className="status-row"><span>receipt</span><b>YATS-2026-0142</b></div>
            <div className="status-row"><span>date</span><b>27 Nov 2026</b></div>
          </GlassCard>

          <GlassCard>
            <h2>what happens next</h2>
            {steps.map(([title, desc], i) => (
              <div className="step-item" key={title}>
                <span className="step-number">{i + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              </div>
            ))}
          </GlassCard>
        </div>

        <div className="hero-actions actions-center" style={{ marginTop: "36px" }}>
          <Link className="button button-primary" href="/client/project-001">view my account</Link>
          <Link className="button button-secondary" href="/">back to home</Link>
        </div>
      </section>
    </PageFrame>
  );
}
