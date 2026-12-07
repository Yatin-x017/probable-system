import Link from "next/link";
import { PageFrame } from "@/components/site/page-frame";
import { ScriptLine } from "@/components/site/brand";

type ErrorKind =
  | "400"
  | "401"
  | "403"
  | "404"
  | "408"
  | "410"
  | "429"
  | "500"
  | "502"
  | "503"
  | "504"
  | "offline"
  | "script-failed"
  | "payment-service-down";

const copy: Record<ErrorKind, { code: string; script: string; title: string; description: string; tone: "sun" | "blue" | "night" }> = {
  "400": { code: "400", script: "something missing", title: "bad request", description: "that link or form sent incomplete data. go back and try once more.", tone: "sun" },
  "401": { code: "401", script: "members only", title: "sign in needed", description: "sign in to your project or studio account to open this page.", tone: "blue" },
  "403": { code: "403", script: "restricted", title: "no access", description: "this account does not have permission for this view.", tone: "night" },
  "404": { code: "404", script: "off course", title: "page not found", description: "that address does not lead anywhere.", tone: "night" },
  "408": { code: "408", script: "took too long", title: "request timeout", description: "the server waited too long for a reply. refresh and try again.", tone: "sun" },
  "410": { code: "410", script: "moved on", title: "page gone", description: "this page or quote link was removed.", tone: "night" },
  "429": { code: "429", script: "take a breath", title: "slow down", description: "too many attempts in a short time. wait a minute and retry.", tone: "sun" },
  "500": { code: "500", script: "my side", title: "something broke", description: "it is logged. nothing you did.", tone: "night" },
  "502": { code: "502", script: "bad connection", title: "bad gateway", description: "a service behind the site gave a bad reply. I am on it.", tone: "sun" },
  "503": { code: "", script: "back soon", title: "tuning the engine", description: "planned work until [time]. I will be right back.", tone: "sun" },
  "504": { code: "504", script: "timed out", title: "gateway timeout", description: "an upstream service did not answer in time. try again shortly.", tone: "sun" },
  offline: { code: "", script: "no signal", title: "you are offline", description: "reconnect and the page picks up where it left.", tone: "sun" },
  "script-failed": { code: "500", script: "part failed", title: "something broke", description: "a part of this page failed to load. refresh to retry.", tone: "night" },
  "payment-service-down": { code: "502", script: "payments paused", title: "bad gateway", description: "the payment gateway is temporarily unreachable. your card was not charged.", tone: "sun" },
};

function StatusOrbIcon({ kind }: { kind: ErrorKind }) {
  if (kind === "503") {
    return (
      <svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 12a9 9 0 1 1-2.64-6.36" />
        <path d="M21 3v6h-6" />
      </svg>
    );
  }
  return (
    <svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 8.82a15 15 0 0 1 20 0" />
      <path d="M5 12.86a10 10 0 0 1 14 0" />
      <path d="M8.5 16.43a5 5 0 0 1 7 0" />
      <circle cx="12" cy="20" r="1" />
    </svg>
  );
}

export function ErrorPage({ kind }: { kind: ErrorKind }) {
  const item = copy[kind];

  return (
    <PageFrame>
      <section className="system-page">
        {item.code ? (
          <p className="error-code">{item.code}</p>
        ) : (
          <div className={`status-orb ${item.tone}`} aria-hidden="true">
            <StatusOrbIcon kind={kind} />
          </div>
        )}
        <ScriptLine>{item.script}</ScriptLine>
        <h1>{item.title}</h1>
        <p className="lead">{item.description}</p>
        {(kind === "502" || kind === "payment-service-down") && (
          <div className="glass-card status-list">
            <div className="status-row">
              <span>site</span>
              <strong>[status]</strong>
            </div>
            <div className="status-row">
              <span>payments</span>
              <strong>[status]</strong>
            </div>
            <div className="status-row">
              <span>forms</span>
              <strong>[status]</strong>
            </div>
          </div>
        )}
        <div className="hero-actions">
          {kind === "404" || kind === "410" ? (
            <>
              <Link className="button button-primary" href="/">
                go home
              </Link>
              <Link className="button button-secondary" href="/work">
                see work
              </Link>
            </>
          ) : kind === "401" ? (
            <>
              <Link className="button button-primary" href="/client/login">
                client sign in
              </Link>
              <Link className="button button-secondary" href="/studio/login">
                studio sign in
              </Link>
            </>
          ) : kind === "offline" ? (
            <Link className="button button-primary" href="/">
              retry
            </Link>
          ) : (
            <>
              <Link className="button button-primary" href="/">
                try again
              </Link>
              <a className="button button-secondary" href="mailto:yatinx017@gmail.com">
                email me
              </a>
            </>
          )}
        </div>
      </section>
    </PageFrame>
  );
}

export const ErrorView = ErrorPage;
export function MaintenanceView() {
  return <ErrorPage kind="503" />;
}
export function OfflineView() {
  return <ErrorPage kind="offline" />;
}
