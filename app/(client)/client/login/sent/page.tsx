import Link from "next/link";
import { PageFrame } from "@/components/site/page-frame";
import { Plane, ScriptLine } from "@/components/site/brand";

export default function ClientLoginSentPage() {
  return (
    <PageFrame nav={false} footer="logo">
      <div className="portal-shell">
        <header className="portal-topbar">
          <Link className="portal-brand" href="/" style={{ textDecoration: "none" }}>
            <Plane />
            <span>yats · client portal</span>
          </Link>
          <Link className="button button-secondary button-compact" href="/">
            back to site
          </Link>
        </header>

        <div className="portal-split">
          <div className="glass-card portal-card">
            <div className="status-orb blue" style={{ margin: "0 0 20px", width: "88px", height: "88px" }} aria-hidden="true">
              <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3.5" y="5.5" width="17" height="13" rx="3" />
                <path d="m4 7 8 6 8-6" />
              </svg>
            </div>
            <ScriptLine tone="dark">check your inbox</ScriptLine>
            <h1>link sent</h1>
            <p style={{ fontSize: "17px", lineHeight: 1.5, marginBottom: "24px" }}>
              I sent a sign-in link to your project email. It stays active for 15 minutes.
            </p>
            <div className="hero-actions" style={{ marginTop: 0 }}>
              <Link className="button button-primary button-compact" href="/client/project-001">
                open project preview
              </Link>
              <Link className="button button-secondary button-compact" href="/client/login">
                use another email
              </Link>
            </div>
            <Link
              className="inline-link"
              href="/studio/login"
              style={{ display: "inline-block", marginTop: "20px", fontWeight: 800, fontSize: "14px" }}
            >
              studio owner? sign in here
            </Link>
          </div>

          <div className="portal-preview-stage" aria-hidden="true">
            <i className="portal-ring-a" />
            <i className="portal-ring-b" />
            <div className="glass float-card float-card-1">
              <strong style={{ fontSize: "26px" }}>64% done</strong>
              <small style={{ fontSize: "13px", fontWeight: 600 }}>DR Telecommunication</small>
            </div>
            <div className="glass float-card float-card-2">
              <span style={{ fontSize: "13px", fontWeight: 800 }}>next milestone</span>
              <strong style={{ fontSize: "20px", display: "block", margin: "6px 0" }}>staging review link</strong>
              <small>due 05 Dec</small>
            </div>
            <div className="glass float-card float-card-3">
              <span className="chip">ready</span>
              <strong style={{ fontSize: "18px", display: "block", marginTop: "8px" }}>brand book</strong>
            </div>
          </div>
        </div>
      </div>
    </PageFrame>
  );
}
