import Link from "next/link";
import { PagesStatesPanel } from "@/components/studio/pages-states-panel";
import { SampleAreaChart, SampleBars, Sparkline } from "@/components/studio/charts";
import {
  CmsDashboard,
  ColdMailDashboard,
  FollowUpsDashboard,
  GoalsDashboard,
  InteractiveAmsDashboard,
  InteractiveCrmDashboard,
  RevenueDashboard,
} from "@/components/studio/studio-views";
import { pageRegistry } from "@/lib/page-registry";
import { Plane, ScriptLine } from "@/components/site/brand";
import { Footer } from "@/components/site/footer";

const modules = [
  { key: "", label: "crm" },
  { key: "ams", label: "ams" },
  { key: "admin", label: "admin" },
  { key: "cms", label: "cms" },
  { key: "cold-mail", label: "cold mail" },
  { key: "revenue", label: "revenue" },
  { key: "follow-ups", label: "follow-ups" },
  { key: "goals", label: "goals" },
];

const headings: Record<string, { script: string; action: string }> = {
  "": { script: "who's next", action: "+ new lead" },
  ams: { script: "every client in one place", action: "+ new account" },
  admin: { script: "the control room", action: "publish changes" },
  cms: { script: "everything the site says", action: "+ new entry" },
  "cold-mail": { script: "reach the right people", action: "+ new campaign" },
  revenue: { script: "money in, money owed", action: "+ log invoice" },
  "follow-ups": { script: "nobody falls through", action: "+ add follow-up" },
  goals: { script: "what you are building toward", action: "+ new goal" },
};

function AdminDashboard() {
  return (
    <>
      <div className="studio-stats-4">
        {[
          ["cms", "10 pages live", "published", "chip-blue", "0,19 25,15 50,17 75,11 100,8"],
          ["cold mail", "4 queued", "sending", "chip-blue", "0,22 25,13 50,15 75,11 100,13"],
          ["revenue", "month to date", "synced", "chip-blue", "0,17 25,19 50,15 75,13 100,6"],
          ["follow-ups", "3 due", "on", "chip-blue", "0,11 25,15 50,13 75,19 100,17"],
        ].map(([label, sub, status, tone, pts]) => (
          <article className="glass-card admin-stat" key={label}>
            <div>
              <strong style={{ fontSize: "26px" }}>{label}</strong>
              <span className={`chip ${tone}`}>{status}</span>
            </div>
            <p>{sub}</p>
            <Sparkline points={pts} />
          </article>
        ))}
      </div>

      <div className="studio-row-2-1">
        <article className="glass-card admin-panel">
          <header>
            <h2>site visits</h2>
            <span>last 8 weeks</span>
          </header>
          <SampleAreaChart gradientId="admin-visits" />
          <p className="muted-note">sample shape, connect data to fill</p>
        </article>

        <article className="glass-card admin-panel">
          <header>
            <h2>cold mail</h2>
            <span>sent vs replied</span>
          </header>
          <SampleBars />
          <p className="muted-note">light blue sent, dark blue replied · sample shape, connect data to fill</p>
        </article>
      </div>

      <div className="studio-row-2-1">
        <article className="glass-card admin-panel">
          <header>
            <h2>content</h2>
            <Link href="/studio/cms">cms</Link>
          </header>
          <div className="admin-table-wrap">
            <table>
              <thead>
                <tr>
                  <th>title</th>
                  <th>type</th>
                  <th>status</th>
                  <th>edited</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["home", "page", "published", "chip-blue", "27 Nov"],
                  ["work", "page", "published", "chip-blue", "27 Nov"],
                  ["about and contact", "page", "published", "chip-blue", "27 Nov"],
                  ["dr telecommunication", "project", "review", "chip-sun", "26 Nov"],
                ].map(([name, kind, status, tone, date]) => (
                  <tr key={name}>
                    <td><b>{name}</b></td>
                    <td>{kind}</td>
                    <td><span className={`chip ${tone}`}>{status}</span></td>
                    <td>{date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        <div style={{ display: "grid", gap: "20px" }}>
          <article className="glass-card admin-panel">
            <header><h2>users and roles</h2></header>
            {[
              ["Yatin", "yatinx017@gmail.com", "owner", ""],
              ["Collaborator seat", "invite pending", "editor", "chip-light"],
              ["Deepak R.", "drtelecom.delhi@example.com", "viewer", "chip-light"],
            ].map(([name, email, role, tone]) => (
              <div className="data-row" key={role}>
                <div><b>{name}</b><small>{email}</small></div>
                <span className={`chip ${tone}`}>{role}</span>
              </div>
            ))}
          </article>

          <article className="glass-card admin-panel">
            <header><h2>activity</h2></header>
            {[
              ["page published", "home", "just now"],
              ["lead added", "crm", "2h ago"],
              ["invoice marked paid", "ams", "yesterday"],
              ["cold mail batch sent", "12 emails", "3d ago"],
            ].map(([ev, sub, when]) => (
              <div className="data-row" key={ev}>
                <div><b>{ev}</b><small>{sub}</small></div>
                <small>{when}</small>
              </div>
            ))}
          </article>
        </div>
      </div>

      <PagesStatesPanel entries={pageRegistry} />
    </>
  );
}

export default async function StudioPage({
  params,
  searchParams,
}: {
  params: Promise<{ segments?: string[] }>;
  searchParams: Promise<{ state?: string }>;
}) {
  const [{ segments = [] }, { state }] = await Promise.all([params, searchParams]);
  const key = segments.join("/");
  const title = modules.find((m) => m.key === key)?.label ?? "crm";
  const meta = headings[key] ?? headings[""];

  const noPermission = state === "no-permission";
  const empty = state === "empty";
  const loading = state === "loading";
  const failed = state === "failed";
  const saveFailed = state === "save-failed";
  const unsynced = state === "unsynced";

  return (
    <main className="studio-app">
      <aside className="studio-sidebar glass">
        <Link className="studio-brand" href="/studio">
          <Plane />
          <b>yats</b>
        </Link>
        <span className="workspace-label">workspace</span>
        <nav aria-label="studio navigation">
          {modules.map((m) => (
            <Link
              key={m.key}
              aria-current={key === m.key ? "page" : undefined}
              className={key === m.key ? "studio-active" : undefined}
              href={`/studio${m.key ? `/${m.key}` : ""}`}
            >
              <i aria-hidden="true" />
              {m.label}
            </Link>
          ))}
        </nav>
        <Link className="studio-pages-link" href="/studio/admin#pages-and-states">
          view all pages
        </Link>
        <div className="studio-user">
          <span className="avatar-mark">Y</span>
          <div>
            <strong>Yatin</strong>
            <small>owner</small>
          </div>
        </div>
      </aside>

      <section className="studio-main">
        <header className="studio-topbar glass">
          <Link className="brand" href="/studio" style={{ fontSize: "20px" }}>
            <Plane size={24} />
            <b>yats</b>
          </Link>
          <details className="mobile-menu" style={{ display: "block" }}>
            <summary aria-label="open studio menu">
              <span />
              <span />
              <span />
            </summary>
            <div className="mobile-menu-panel glass">
              {modules.map((m) => (
                <Link
                  key={m.key}
                  className={key === m.key ? "active" : undefined}
                  href={`/studio${m.key ? `/${m.key}` : ""}`}
                >
                  {m.label}
                </Link>
              ))}
              <Link href="/studio/admin#pages-and-states">view all pages</Link>
              <Link className="mobile-menu-cta" href="/studio/login">sign out</Link>
            </div>
          </details>
        </header>

        <div className="studio-content">
          {unsynced && (
            <div className="unsynced-banner" role="status">
              <span>offline edits saved locally — reconnect to sync with studio database.</span>
              <Link href={`/studio${key ? `/${key}` : ""}`} style={{ fontWeight: 800 }}>
                retry sync
              </Link>
            </div>
          )}

          {saveFailed && (
            <div className="toast-float" role="alert">
              <span>could not save changes. nothing was lost.</span>
              <Link href={`/studio${key ? `/${key}` : ""}`} style={{ color: "#FFD66B", fontWeight: 800 }}>
                dismiss
              </Link>
            </div>
          )}

          <header className="studio-page-heading">
            <div>
              <ScriptLine size="studio">{meta.script}</ScriptLine>
              <h1>{title}</h1>
            </div>
            <Link className="button button-primary" href={`/studio${key ? `/${key}` : ""}?state=empty`}>
              {meta.action}
            </Link>
          </header>

          {noPermission ? (
            <section className="glass-card">
              <h2>no permission</h2>
              <p style={{ marginTop: "8px" }}>This view is not available for the current role.</p>
            </section>
          ) : loading ? (
            <section className="glass-card loading-card" aria-label="loading">
              <p>loading {title}…</p>
            </section>
          ) : failed ? (
            <section className="glass-card" role="alert">
              <h2>could not load {title}</h2>
              <p style={{ marginTop: "8px", marginBottom: "18px" }}>Try refreshing or check your connection.</p>
              <Link className="button button-primary button-compact" href={`/studio${key ? `/${key}` : ""}`}>
                retry
              </Link>
            </section>
          ) : empty ? (
            <section className="glass-card">
              <h2>nothing here yet</h2>
              <p style={{ marginTop: "8px", marginBottom: "18px" }}>[items will appear here]</p>
              <Link className="button button-primary button-compact" href={`/studio${key ? `/${key}` : ""}`}>
                back to {title}
              </Link>
            </section>
          ) : key === "admin" ? (
            <AdminDashboard />
          ) : key === "" ? (
            <InteractiveCrmDashboard />
          ) : key === "ams" ? (
            <InteractiveAmsDashboard />
          ) : key === "cms" ? (
            <CmsDashboard />
          ) : key === "cold-mail" ? (
            <ColdMailDashboard />
          ) : key === "revenue" ? (
            <RevenueDashboard />
          ) : key === "follow-ups" ? (
            <FollowUpsDashboard />
          ) : key === "goals" ? (
            <GoalsDashboard />
          ) : (
            <InteractiveCrmDashboard />
          )}

          <div className="state-shortcuts">
            <Link href={`/studio${key ? `/${key}` : ""}?state=empty`}>empty</Link>
            <Link href={`/studio${key ? `/${key}` : ""}?state=loading`}>loading</Link>
            <Link href={`/studio${key ? `/${key}` : ""}?state=failed`}>failed</Link>
            <Link href={`/studio${key ? `/${key}` : ""}?state=no-permission`}>no permission</Link>
          </div>

          <Footer mode="logo" />
        </div>

        <nav className="studio-mobile-tabs glass" aria-label="mobile studio">
          <Link className={key === "" ? "studio-active" : undefined} href="/studio">crm</Link>
          <Link className={key === "ams" ? "studio-active" : undefined} href="/studio/ams">ams</Link>
          <Link className={key === "admin" ? "studio-active" : undefined} href="/studio/admin">admin</Link>
          <Link className={!["", "ams", "admin"].includes(key) ? "studio-active" : undefined} href="/studio/cms">more</Link>
        </nav>
      </section>
    </main>
  );
}
