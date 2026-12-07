import Link from "next/link";
import { PageFrame } from "@/components/site/page-frame";
import { ScriptLine } from "@/components/site/brand";

export default function StartSentPage() {
  return (
    <PageFrame>
      <section className="system-page">
        <div className="status-orb blue" aria-hidden="true">
          <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3.5" y="5.5" width="17" height="13" rx="3" />
            <path d="m4 7 8 6 8-6" />
          </svg>
        </div>
        <ScriptLine>got it</ScriptLine>
        <h1>brief received</h1>
        <p className="lead">I will reply within 24–48 hours. A copy is in your inbox.</p>
        <div className="glass-card status-list">
          <div className="status-row"><span>1 · I read your brief</span><b>today</b></div>
          <div className="status-row"><span>2 · I send a quote</span><b>24–48 hours</b></div>
          <div className="status-row"><span>3 · you pay the deposit</span><b>when ready</b></div>
        </div>
        <div className="hero-actions">
          <Link className="button button-primary" href="/">back to home</Link>
          <Link className="button button-secondary" href="/work">see my work</Link>
        </div>
      </section>
    </PageFrame>
  );
}
