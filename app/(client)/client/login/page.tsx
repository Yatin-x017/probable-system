import Link from "next/link";
import { PageFrame } from "@/components/site/page-frame";
import { PreviewForm } from "@/components/interactive";
import { Plane, ScriptLine } from "@/components/site/brand";

function ClientPreviewCards() {
  return (
    <div className="portal-preview-stage" aria-hidden="true">
      <i className="portal-ring-a" />
      <i className="portal-ring-b" />
      <div className="glass float-card float-card-1">
        <svg width="96" height="68" viewBox="0 0 100 70">
          <path d="M6 58Q40 6 96 24" fill="none" stroke="#1F56BD" strokeWidth="4" strokeDasharray="1 9" strokeLinecap="round" />
          <g transform="translate(52 24) rotate(-3) scale(.65) translate(-37.5 -35)">
            <path d="M73.5 1L.8 32.7 28.6 40z" fill="#8FD0FF" />
            <path d="M73.5 1L28.6 40l14.1 19.5z" fill="#4F93E8" />
            <path d="M28.6 40l8.1 28.5 6-9z" fill="#1F56BD" />
          </g>
        </svg>
        <div>
          <strong style={{ fontSize: "28px", letterSpacing: "-.04em", display: "block" }}>64% done</strong>
          <small style={{ fontSize: "13px", fontWeight: 600 }}>DR Telecommunication</small>
        </div>
      </div>

      <div className="glass float-card float-card-2">
        <span style={{ fontSize: "13px", fontWeight: 800 }}>next milestone</span>
        <strong style={{ fontSize: "21px", letterSpacing: "-.03em", display: "block", margin: "6px 0" }}>staging review link</strong>
        <small style={{ fontSize: "13px", fontWeight: 600 }}>due 05 Dec</small>
      </div>

      <div className="glass float-card float-card-3">
        <span className="chip">ready</span>
        <strong style={{ fontSize: "18px", display: "block", marginTop: "10px" }}>brand book</strong>
        <small style={{ fontSize: "13px", fontWeight: 600, display: "block", marginTop: "4px" }}>download when you like.</small>
      </div>
    </div>
  );
}

export default function ClientLoginPage() {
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
            <ScriptLine tone="dark">hello again</ScriptLine>
            <h1>your project</h1>
            <PreviewForm success="link sent">
              <label>
                email
                <input required type="email" placeholder="you@business.com" />
              </label>
              <label>
                project code
                <input required placeholder="e.g. YATS-001" />
              </label>
            </PreviewForm>
            <p className="muted-note" style={{ marginTop: "16px" }}>
              no password needed. I send a link to the email on your project.
            </p>
            <Link
              className="inline-link"
              href="/studio/login"
              style={{ display: "inline-block", marginTop: "16px", fontWeight: 800, fontSize: "14px" }}
            >
              studio owner? sign in here
            </Link>
          </div>
          <ClientPreviewCards />
        </div>
      </div>
    </PageFrame>
  );
}
