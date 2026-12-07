import Link from "next/link";
import { PageFrame } from "@/components/site/page-frame";
import { PreviewForm } from "@/components/interactive";
import { Plane, ScriptLine } from "@/components/site/brand";
import { Sparkline } from "@/components/studio/charts";
import { getForcedState } from "@/lib/forced-state";

export default async function StudioLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ state?: string }>;
}) {
  const state = await getForcedState(searchParams);
  const wrongPassword = state === "wrong-password";
  const sessionExpired = state === "session-expired";

  return (
    <PageFrame nav={false} footer="logo">
      <div className="portal-shell">
        <header className="portal-topbar">
          <Link className="portal-brand" href="/" style={{ textDecoration: "none" }}>
            <Plane />
            <span>yats · studio login</span>
          </Link>
          <Link className="button button-secondary button-compact" href="/">
            back to site
          </Link>
        </header>

        <div className="portal-split">
          <div className="glass-card portal-card">
            <ScriptLine tone="dark">welcome back</ScriptLine>
            <h1>sign in</h1>
            {sessionExpired && (
              <div className="unsynced-banner" role="alert">
                <span>your studio session expired. sign in again to continue.</span>
              </div>
            )}
            <PreviewForm success="signed in">
              <label>
                email
                <input type="email" required placeholder="yatinx017@gmail.com" />
              </label>
              <label>
                password
                <input
                  type="password"
                  required
                  placeholder="enter studio password"
                  className={wrongPassword ? "input-invalid" : undefined}
                  aria-invalid={wrongPassword || undefined}
                />
                {wrongPassword && (
                  <span className="form-error" role="alert">
                    that password does not match. try again.
                  </span>
                )}
              </label>
            </PreviewForm>
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", marginTop: "16px", fontSize: "14px", fontWeight: 800 }}>
              <Link className="inline-link" href="/studio/login?state=wrong-password">
                wrong password state
              </Link>
              <Link className="inline-link" href="/client/login">
                client? sign in to your project
              </Link>
            </div>
            <p className="muted-note">
              studio access only. you will stay signed in on this device for 30 days.
            </p>
          </div>

          <div className="portal-preview-stage" aria-hidden="true">
            <i className="portal-ring-a" />
            <i className="portal-ring-b" />
            <div className="glass float-card float-card-1" style={{ display: "block" }}>
              <div style={{ fontWeight: 800, fontSize: "14px" }}>revenue</div>
              <div style={{ fontSize: "34px", fontWeight: 800, letterSpacing: "-.04em", margin: "4px 0" }}>₹ 1,45,000</div>
              <Sparkline />
              <small style={{ fontSize: "12px", fontWeight: 600 }}>month to date</small>
            </div>

            <div className="glass float-card float-card-2" style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <svg width="60" height="60" viewBox="0 0 64 64">
                <circle cx="32" cy="32" r="26" fill="none" stroke="#fff" strokeWidth="9" />
                <circle cx="32" cy="32" r="26" fill="none" stroke="#1F56BD" strokeWidth="9" strokeLinecap="round" strokeDasharray="98 163" transform="rotate(-90 32 32)" />
              </svg>
              <div>
                <div style={{ fontSize: "28px", fontWeight: 800 }}>3</div>
                <div style={{ fontSize: "13px", fontWeight: 600 }}>follow-ups due</div>
              </div>
            </div>

            <div className="glass float-card float-card-3">
              <span className="chip">assistant</span>
              <div style={{ fontWeight: 800, fontSize: "17px", marginTop: "10px" }}>draft ready for Deepak R.</div>
              <div style={{ fontWeight: 600, fontSize: "13px", marginTop: "4px" }}>review, edit, then send.</div>
            </div>
          </div>
        </div>
      </div>
    </PageFrame>
  );
}
