import Link from "next/link";
import { PageFrame, PageIntro } from "@/components/site/page-frame";
import { PreviewForm, ToggleChips } from "@/components/interactive";
import { GlassCard } from "@/components/ui";
import { ScriptLine } from "@/components/site/brand";
import { PaperPlaneFlight } from "@/components/site/paper-plane-flight";
import { getForcedState } from "@/lib/forced-state";

const nextSteps = [
  ["I read your brief", "You hear back within 24–48 hours."],
  ["you get a fixed quote", "A clear price before anything is built."],
  ["pay the deposit", "Secure checkout, then I start."],
];

export default async function StartPage({
  searchParams,
}: {
  searchParams: Promise<{ state?: string }>;
}) {
  const state = await getForcedState(searchParams);

  if (state === "sent") {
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

  if (state === "failed") {
    return (
      <PageFrame>
        <section className="system-page">
          <div className="status-orb night" aria-hidden="true">
            <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <path d="M9 9l6 6M15 9l-6 6" />
            </svg>
          </div>
          <ScriptLine>that did not go through</ScriptLine>
          <h1>brief did not send</h1>
          <p className="lead">Nothing is lost. Your answers are saved on this page.</p>
          <div className="glass-card status-list" role="alert">
            <div className="status-row"><span>name</span><b>saved locally</b></div>
            <div className="status-row"><span>email</span><b>ready to retry</b></div>
            <div className="status-row"><span>business</span><b>preserved on page</b></div>
          </div>
          <div className="hero-actions">
            <Link className="button button-primary" href="/start">try again</Link>
            <a className="button button-secondary" href="mailto:yatinx017@gmail.com">email me instead</a>
          </div>
        </section>
      </PageFrame>
    );
  }

  if (state === "sending") {
    return (
      <PageFrame>
        <section className="system-page">
          <div className="status-orb blue" aria-hidden="true">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 2 11 13" />
              <path d="m22 2-7 20-4-9-9-4 20-7z" />
            </svg>
          </div>
          <ScriptLine>one moment</ScriptLine>
          <h1>sending your brief</h1>
          <p className="lead">Keep this tab open. It takes a moment.</p>
        </section>
      </PageFrame>
    );
  }

  const hasErrors = state === "errors";

  return (
    <PageFrame>
      <div className="page-content start-page">
        {state === "default" && <PaperPlaneFlight variant="start" overlay />}
        <PageIntro
          align="left"
          size="h2"
          script="tell me about it"
          title="start a project"
          subtitle="A few details and I will reply within 24–48 hours."
        />

        <div className="start-grid">
          <PreviewForm success="brief saved">
            <div className="form-row">
              <label>
                your name
                <input required autoComplete="name" placeholder="your full name" />
              </label>
              <label>
                email
                <input
                  required
                  type="email"
                  autoComplete="email"
                  placeholder="you@business.com"
                  className={hasErrors ? "input-invalid" : undefined}
                  aria-invalid={hasErrors || undefined}
                />
                {hasErrors && <span className="form-error" role="alert">enter a valid email address.</span>}
              </label>
            </div>
            <div className="form-row">
              <label>
                business name
                <input required placeholder="your shop or brand name" />
              </label>
              <label>
                city and country
                <input required placeholder="e.g. Delhi, India" />
              </label>
            </div>
            <ToggleChips name="what do you need" values={["website", "brand identity", "business tool", "not sure yet"]} />
            <ToggleChips name="budget" values={["₹ 15,000 – 30,000", "₹ 30,000 – 60,000", "₹ 60,000+", "not sure yet"]} />
            <label>
              tell me more
              <textarea
                required
                minLength={10}
                placeholder="Tell me what your business does, what isn't working today, and what you'd like built."
                className={hasErrors ? "input-invalid" : undefined}
                aria-invalid={hasErrors || undefined}
              />
              {hasErrors && <span className="form-error" role="alert">add at least a short sentence about your project.</span>}
            </label>
          </PreviewForm>

          <GlassCard>
            <h2 style={{ fontSize: "28px", marginBottom: "22px" }}>what happens next</h2>
            {nextSteps.map(([heading, desc], i) => (
              <div className="step-item" key={heading}>
                <span className="step-number">{i + 1}</span>
                <div>
                  <h3>{heading}</h3>
                  <p>{desc}</p>
                </div>
              </div>
            ))}
          </GlassCard>
        </div>
      </div>
    </PageFrame>
  );
}
