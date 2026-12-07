"use client";

import { useState } from "react";
import Link from "next/link";
import { DonutChart, PairedBars, SampleAreaChart, SampleBars, Sparkline } from "@/components/studio/charts";

type LeadCard = { id: string; title: string; note: string; chip: string; chipTone?: string; stage: "lead" | "contacted" | "proposal" | "won" };

const initialLeads: LeadCard[] = [
  { id: "l1", title: "[lead name]", note: "overseas · found via cold mail", chip: "cold mail", stage: "lead" },
  { id: "l2", title: "crumb and confetti", note: "cafe reservation template", chip: "referral", stage: "lead" },
  { id: "l3", title: "[lead name]", note: "replied · wants a call", chip: "call booked", chipTone: "chip-blue", stage: "contacted" },
  { id: "l4", title: "[lead name]", note: "portfolio sent", chip: "follow up", chipTone: "chip-sun", stage: "contacted" },
  { id: "l5", title: "dr telecommunication", note: "inventory and billing upgrade", chip: "₹ [amount]", stage: "proposal" },
  { id: "l6", title: "[lead name]", note: "brand identity + site", chip: "₹ [amount]", stage: "proposal" },
  { id: "l7", title: "bharat money book", note: "ledger app, retainer", chip: "active", chipTone: "chip-blue", stage: "won" },
  { id: "l8", title: "[lead name]", note: "website deposit paid", chip: "paid", chipTone: "chip-blue", stage: "won" },
];

const stages: Array<LeadCard["stage"]> = ["lead", "contacted", "proposal", "won"];

export function InteractiveCrmDashboard() {
  const [cards, setCards] = useState<LeadCard[]>(initialLeads);

  function advanceStage(id: string) {
    setCards((prev) =>
      prev.map((card) => {
        if (card.id !== id) return card;
        const idx = stages.indexOf(card.stage);
        return { ...card, stage: stages[(idx + 1) % stages.length] };
      })
    );
  }

  return (
    <>
      <div className="studio-stats-4">
        {[
          ["[n]", "open leads", "0,22 20,15 40,17 60,11 80,13 100,6"],
          ["[n]", "proposals out", "0,15 20,19 40,13 60,17 80,11 100,13"],
          ["₹ [amount]", "won this month", "0,24 20,19 40,22 60,15 80,13 100,8"],
          ["[n]", "follow-ups due", "0,8 20,13 40,11 60,17 80,15 100,19"],
        ].map(([val, label, pts]) => (
          <article className="glass-card admin-stat" key={label}>
            <strong>{val}</strong>
            <p>{label}</p>
            <Sparkline points={pts} />
          </article>
        ))}
      </div>

      <div className="studio-row-2-1">
        <article className="glass-card admin-panel">
          <header>
            <h2>leads</h2>
            <span>jun to nov</span>
          </header>
          <SampleAreaChart labels={["jun", "jul", "aug", "sep", "oct", "nov"]} gradientId="crm-area" />
          <p className="muted-note">sample shape, connect data to fill</p>
        </article>

        <article className="glass-card admin-panel">
          <header>
            <h2>lead sources</h2>
            <span>share</span>
          </header>
          <div className="donut-wrap">
            <DonutChart
              centerValue="[n]"
              centerLabel="leads"
              segments={[
                { color: "#1F56BD", dash: "144 132", offset: "0" },
                { color: "#4F93E8", dash: "75 201", offset: "-152" },
                { color: "#FFD66B", dash: "34 242", offset: "-235" },
              ]}
            />
            <ul className="donut-legend">
              <li><i style={{ background: "#1F56BD" }} />cold mail<em>[%]</em></li>
              <li><i style={{ background: "#4F93E8" }} />referral<em>[%]</em></li>
              <li><i style={{ background: "#FFD66B" }} />portfolio site<em>[%]</em></li>
            </ul>
          </div>
        </article>
      </div>

      <div className="studio-row-3-1">
        <article className="glass-card admin-panel">
          <header>
            <h2>pipeline</h2>
            <span>click a card to move stage</span>
          </header>
          <div className="kanban">
            {stages.map((stage) => {
              const items = cards.filter((c) => c.stage === stage);
              return (
                <div className="kanban-col" key={stage}>
                  <h3>
                    <span>{stage}</span>
                    <span>{items.length}</span>
                  </h3>
                  {items.map((card) => (
                    <button
                      type="button"
                      className="kanban-card"
                      key={card.id}
                      onClick={() => advanceStage(card.id)}
                      style={{ width: "100%", textAlign: "left", cursor: "pointer" }}
                    >
                      <b>{card.title}</b>
                      <p>{card.note}</p>
                      <span className={`chip ${card.chipTone ?? "chip-light"}`} style={{ justifySelf: "start" }}>
                        {card.chip}
                      </span>
                    </button>
                  ))}
                </div>
              );
            })}
          </div>
        </article>

        <article className="glass-card admin-panel">
          <header>
            <h2>follow-ups</h2>
            <span>next 7 days</span>
          </header>
          {[
            ["[lead name]", "send proposal · today", "due today", "chip-sun"],
            ["[lead name]", "check reply to cold mail", "tomorrow", "chip-light"],
            ["dr telecommunication", "review proposal feedback", "fri", "chip-light"],
            ["[lead name]", "second touch after call", "mon", "chip-light"],
          ].map(([who, step, when, tone], idx) => (
            <div className="data-row" key={idx}>
              <div>
                <b>{who}</b>
                <small>{step}</small>
              </div>
              <span className={`chip ${tone}`}>{when}</span>
            </div>
          ))}
        </article>
      </div>
    </>
  );
}

const amsAccounts = [
  { id: "project-001", client: "DR Telecommunication", project: "inventory + POS", stage: "build", nextDate: "[date]", billing: "invoice sent", billingTone: "chip-sun", pct: 50 },
  { id: "project-002", client: "Bharat Money Book", project: "ledger app", stage: "retainer", nextDate: "[date]", billing: "paid", billingTone: "chip-blue", pct: 85 },
  { id: "project-003", client: "Crumb & Confetti", project: "cafe template", stage: "review", nextDate: "[date]", billing: "deposit due", billingTone: "chip-sun", pct: 72 },
  { id: "project-004", client: "[client name]", project: "brand identity", stage: "kickoff", nextDate: "[date]", billing: "draft", billingTone: "chip-light", pct: 20 },
  { id: "project-005", client: "[client name]", project: "website", stage: "live", nextDate: "[date]", billing: "paid", billingTone: "chip-blue", pct: 100 },
];

export function InteractiveAmsDashboard() {
  const [selectedId, setSelectedId] = useState("project-001");
  const selected = amsAccounts.find((a) => a.id === selectedId) ?? amsAccounts[0];
  const dash = Math.round((selected.pct / 100) * 276);

  return (
    <>
      <div className="studio-stats-4">
        {[
          ["[n]", "active accounts", "0,19 20,17 40,15 60,15 80,11 100,8"],
          ["[n]", "projects in build", "0,17 20,15 40,19 60,13 80,15 100,11"],
          ["₹ [amount]", "unpaid invoices", "0,11 20,15 40,13 60,17 80,15 100,19"],
          ["[n]", "renewals this quarter", "0,22 20,19 40,19 60,15 80,13 100,13"],
        ].map(([val, label, pts]) => (
          <article className="glass-card admin-stat" key={label}>
            <strong>{val}</strong>
            <p>{label}</p>
            <Sparkline points={pts} />
          </article>
        ))}
      </div>

      <div className="studio-row-2-1">
        <article className="glass-card admin-panel">
          <header>
            <h2>revenue</h2>
            <span>jun to nov</span>
          </header>
          <SampleBars labels={["jun", "jul", "aug", "sep", "oct", "nov"]} />
          <p className="muted-note">₹ [amount] total · sample shape, connect data to fill</p>
        </article>

        <article className="glass-card admin-panel">
          <header>
            <h2>billing</h2>
            <span>all invoices</span>
          </header>
          <div className="donut-wrap">
            <DonutChart
              centerValue="[n]"
              centerLabel="invoices"
              segments={[
                { color: "#1F56BD", dash: "158 118", offset: "0" },
                { color: "#FFD66B", dash: "61 215", offset: "-166" },
                { color: "#8FD0FF", dash: "34 242", offset: "-235" },
              ]}
            />
            <ul className="donut-legend">
              <li><i style={{ background: "#1F56BD" }} />paid<em>[n]</em></li>
              <li><i style={{ background: "#FFD66B" }} />sent<em>[n]</em></li>
              <li><i style={{ background: "#8FD0FF" }} />draft<em>[n]</em></li>
            </ul>
          </div>
        </article>
      </div>

      <div className="studio-row-3-1">
        <article className="glass-card admin-panel">
          <header>
            <h2>client accounts</h2>
            <span>[n] total · click row to inspect</span>
          </header>
          <div className="admin-table-wrap">
            <table>
              <thead>
                <tr>
                  <th>client</th>
                  <th>project</th>
                  <th>stage</th>
                  <th>next date</th>
                  <th>billing</th>
                </tr>
              </thead>
              <tbody>
                {amsAccounts.map((acct) => (
                  <tr
                    key={acct.id}
                    className={acct.id === selected.id ? "row-selected" : undefined}
                    onClick={() => setSelectedId(acct.id)}
                    style={{ cursor: "pointer" }}
                  >
                    <td><b>{acct.client}</b></td>
                    <td>{acct.project}</td>
                    <td>{acct.stage}</td>
                    <td>{acct.nextDate}</td>
                    <td><span className={`chip ${acct.billingTone}`}>{acct.billing}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        <article className="glass-card admin-panel">
          <header>
            <h2>{selected.client}</h2>
            <span>selected</span>
          </header>
          <div className="donut-wrap" style={{ justifyContent: "flex-start", paddingBlock: "8px" }}>
            <DonutChart
              centerValue={`${selected.pct}%`}
              centerLabel="done"
              segments={[{ color: "#1F56BD", dash: `${dash} ${276 - dash}`, offset: "0" }]}
            />
            <div style={{ flex: 1, minWidth: "160px" }}>
              {[
                ["discovery and scope", "signed off", "done", "chip-blue"],
                ["design render", "approved", "done", "chip-blue"],
                ["build", "in progress", "now", ""],
                ["handover", "training and files", "[date]", "chip-light"],
              ].map(([mTitle, mSub, mStatus, tone]) => (
                <div className="data-row" key={mTitle} style={{ paddingBlock: "8px" }}>
                  <div>
                    <b style={{ fontSize: "13px" }}>{mTitle}</b>
                    <small>{mSub}</small>
                  </div>
                  <span className={`chip ${tone}`}>{mStatus}</span>
                </div>
              ))}
            </div>
          </div>

          <p className="workspace-label" style={{ marginLeft: 0, marginTop: "12px" }}>invoices</p>
          {[
            ["deposit", "₹ [amount] · 50%", "paid", "chip-blue"],
            ["milestone 2", "₹ [amount]", "sent", "chip-sun"],
            ["final", "₹ [amount]", "not sent", "chip-light"],
          ].map(([label, sub, status, tone]) => (
            <div className="data-row" key={label} style={{ paddingBlock: "8px" }}>
              <div>
                <b style={{ fontSize: "13px" }}>{label}</b>
                <small>{sub}</small>
              </div>
              <span className={`chip ${tone}`}>{status}</span>
            </div>
          ))}

          <Link className="button button-primary button-compact" href={`/client/${selected.id}`} style={{ marginTop: "16px", width: "100%" }}>
            open client view
          </Link>
        </article>
      </div>
    </>
  );
}

export function CmsDashboard() {
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [body, setBody] = useState("");
  const [savedNotice, setSavedNotice] = useState("");

  return (
    <>
      <div className="studio-stats-3">
        {[
          ["[n]", "pages"],
          ["[n]", "work entries"],
          ["[n]", "drafts"],
        ].map(([val, label]) => (
          <article className="glass-card admin-stat" key={label}>
            <strong>{val}</strong>
            <p>{label}</p>
            <Sparkline />
          </article>
        ))}
      </div>

      <div className="studio-row-2-1">
        <article className="glass-card admin-panel">
          <header>
            <h2>content</h2>
            <span>sample rows</span>
          </header>
          {[
            ["H", "home", "[updated date]", "published", "chip-blue"],
            ["W", "work · dr telecommunication", "[updated date]", "draft", "chip-sun"],
            ["S", "services", "[updated date]", "published", "chip-blue"],
            ["A", "about", "[updated date]", "published", "chip-blue"],
          ].map(([mark, name, date, status, tone]) => (
            <div className="data-row" key={name}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <span className="avatar-mark">{mark}</span>
                <div>
                  <b>{name}</b>
                  <small>{date}</small>
                </div>
              </div>
              <span className={`chip ${tone}`}>{status}</span>
            </div>
          ))}
        </article>

        <article className="glass-card admin-panel">
          <header>
            <h2>status</h2>
            <span>sample shape</span>
          </header>
          <div className="donut-wrap" style={{ flexDirection: "column" }}>
            <DonutChart
              centerValue="[n]"
              segments={[
                { color: "#1F56BD", dash: "194 82", offset: "0" },
                { color: "#8FD0FF", dash: "54 222", offset: "-210" },
              ]}
            />
            <ul className="donut-legend" style={{ width: "100%" }}>
              <li><i style={{ background: "#1F56BD" }} />published<em>[n]</em></li>
              <li><i style={{ background: "#8FD0FF" }} />draft<em>[n]</em></li>
            </ul>
          </div>
        </article>
      </div>

      <div className="studio-row-1-1">
        <article className="glass-card admin-panel">
          <header><h2>editor</h2></header>
          <div className="preview-form" style={{ padding: 0, border: 0, background: "none", boxShadow: "none" }}>
            <label>title<input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="[title]" /></label>
            <label>slug<input value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="[slug]" /></label>
            <label>body<textarea value={body} onChange={(e) => setBody(e.target.value)} placeholder="[body]" /></label>
          </div>
          {savedNotice && <p className="muted-note" role="status" style={{ fontWeight: 700 }}>{savedNotice}</p>}
          <div style={{ display: "flex", gap: "12px", marginTop: "16px", flexWrap: "wrap" }}>
            <button type="button" className="button button-primary button-compact" onClick={() => setSavedNotice("published in preview")}>
              publish
            </button>
            <button type="button" className="button button-secondary button-compact" onClick={() => setSavedNotice("saved as draft")}>
              save draft
            </button>
          </div>
        </article>

        <article className="glass-card admin-panel">
          <header><h2>preview</h2><span>live preview</span></header>
          <div style={{ borderRadius: "22px", background: "linear-gradient(180deg, #4F93E8, #CFE4FA)", padding: "24px", minHeight: "300px" }}>
            <div style={{ display: "inline-block", padding: "6px 14px", borderRadius: "999px", background: "#fff", fontWeight: 800, fontSize: "13px", marginBottom: "16px" }}>
              {slug || "/[slug]"}
            </div>
            <h3 style={{ fontSize: "26px", color: "#fff", marginBottom: "10px" }}>{title || "[page title]"}</h3>
            <div className="glass-card" style={{ padding: "18px", borderRadius: "18px" }}>
              <p style={{ fontSize: "15px" }}>{body || "[your body preview updates as you type]"}</p>
            </div>
          </div>
        </article>
      </div>
    </>
  );
}

export function ColdMailDashboard() {
  return (
    <>
      <div className="studio-stats-3">
        {[["[n]", "sent"], ["[n]", "replied"], ["[n]", "bounced"]].map(([val, label]) => (
          <article className="glass-card admin-stat" key={label}>
            <strong>{val}</strong>
            <p>{label}</p>
            <Sparkline />
          </article>
        ))}
      </div>

      <div className="studio-row-2-1">
        <article className="glass-card admin-panel">
          <header><h2>sent vs replied</h2><span>sample shape · light is sent, deep is replied</span></header>
          <PairedBars />
        </article>

        <article className="glass-card admin-panel">
          <header><h2>funnel</h2><span>sample shape</span></header>
          {[
            ["sent", "[n]", "100%", "#8FD0FF"],
            ["replied", "[n]", "55%", "#4F93E8"],
            ["call booked", "[n]", "25%", "#1F56BD"],
          ].map(([label, val, w, color]) => (
            <div key={label} style={{ marginBottom: "16px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px", fontWeight: 800, marginBottom: "6px" }}>
                <span>{label}</span>
                <span>{val}</span>
              </div>
              <div className="progress-bar-track">
                <div className="progress-bar-fill" style={{ width: w, background: color }} />
              </div>
            </div>
          ))}
        </article>
      </div>

      <div className="studio-row-2-1">
        <article className="glass-card admin-panel">
          <header><h2>campaigns</h2><span>sample rows</span></header>
          {[
            ["A", "[campaign name]", "[audience] · [date]", "sending", "chip-blue"],
            ["B", "[campaign name]", "[audience] · [date]", "draft", "chip-sun"],
            ["C", "[campaign name]", "[audience] · [date]", "done", "chip-light"],
          ].map(([mark, name, sub, status, tone]) => (
            <div className="data-row" key={mark}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <span className="avatar-mark">{mark}</span>
                <div><b>{name}</b><small>{sub}</small></div>
              </div>
              <span className={`chip ${tone}`}>{status}</span>
            </div>
          ))}
        </article>

        <article className="glass-card admin-panel">
          <header><h2>template</h2></header>
          <div className="preview-form" style={{ padding: 0, border: 0, background: "none", boxShadow: "none" }}>
            <label>subject<input placeholder="[subject]" /></label>
            <label>message<textarea placeholder="[message]" /></label>
          </div>
        </article>
      </div>
    </>
  );
}

export function RevenueDashboard() {
  return (
    <>
      <div className="studio-stats-3">
        {[["₹ [amount]", "invoiced"], ["₹ [amount]", "paid"], ["₹ [amount]", "outstanding"]].map(([val, label]) => (
          <article className="glass-card admin-stat" key={label}>
            <strong>{val}</strong>
            <p>{label}</p>
            <Sparkline />
          </article>
        ))}
      </div>

      <div className="studio-row-2-1">
        <article className="glass-card admin-panel">
          <header><h2>revenue path</h2><span>sample shape · dashed line is your goal</span></header>
          <SampleAreaChart labels={["jun", "jul", "aug", "sep", "oct", "nov"]} withGoal gradientId="rev-area" />
        </article>

        <article className="glass-card admin-panel">
          <header><h2>by client</h2><span>sample shape</span></header>
          <div className="donut-wrap" style={{ flexDirection: "column" }}>
            <DonutChart
              centerValue="3"
              segments={[
                { color: "#1F56BD", dash: "112 164", offset: "0" },
                { color: "#4F93E8", dash: "84 192", offset: "-126" },
                { color: "#8FD0FF", dash: "44 232", offset: "-224" },
              ]}
            />
            <ul className="donut-legend" style={{ width: "100%" }}>
              <li><i style={{ background: "#1F56BD" }} />dr telecommunication<em>₹ [amount]</em></li>
              <li><i style={{ background: "#4F93E8" }} />bharat money book<em>₹ [amount]</em></li>
              <li><i style={{ background: "#8FD0FF" }} />crumb and confetti<em>₹ [amount]</em></li>
            </ul>
          </div>
        </article>
      </div>

      <article className="glass-card admin-panel" style={{ marginTop: "20px" }}>
        <header><h2>invoices</h2><span>sample rows</span></header>
        {[
          ["[client]", "invoice [no] · [date]", "paid", "chip-blue"],
          ["[client]", "invoice [no] · [date]", "due", "chip-sun"],
          ["[client]", "invoice [no] · [date]", "draft", "chip-light"],
        ].map(([who, sub, status, tone], idx) => (
          <div className="data-row" key={idx}>
            <div><b>{who}</b><small>{sub}</small></div>
            <span className={`chip ${tone}`}>{status}</span>
          </div>
        ))}
      </article>
    </>
  );
}

export function FollowUpsDashboard() {
  return (
    <>
      <div className="studio-stats-3">
        {[["[n]", "overdue"], ["[n]", "due today"], ["[n]", "upcoming"]].map(([val, label]) => (
          <article className="glass-card admin-stat" key={label}>
            <strong>{val}</strong>
            <p>{label}</p>
            <Sparkline />
          </article>
        ))}
      </div>

      <div className="studio-row-2-1">
        <article className="glass-card admin-panel">
          <header><h2>due</h2><span>sample rows</span></header>
          {[
            ["A", "[lead or client]", "[what to send] · [date]", "overdue", "chip-sun"],
            ["B", "[lead or client]", "[what to send] · today", "today", ""],
            ["C", "[lead or client]", "[what to send] · [date]", "upcoming", "chip-light"],
          ].map(([mark, who, sub, status, tone]) => (
            <div className="data-row" key={mark}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <span className="avatar-mark">{mark}</span>
                <div><b>{who}</b><small>{sub}</small></div>
              </div>
              <span className={`chip ${tone}`}>{status}</span>
            </div>
          ))}
        </article>

        <article className="glass-card admin-panel" style={{ textAlign: "center" }}>
          <header><h2>this week</h2><span>sample shape</span></header>
          <div className="donut-wrap">
            <DonutChart centerValue="[n]" segments={[{ color: "#1F56BD", dash: "168 108", offset: "0" }]} />
          </div>
          <p className="muted-note">cleared of [n] due</p>
        </article>
      </div>

      <article className="glass-card admin-panel" style={{ marginTop: "20px" }}>
        <header><h2>quick add</h2></header>
        <div className="preview-form" style={{ padding: 0, border: 0, background: "none", boxShadow: "none" }}>
          <div className="studio-stats-3">
            <label>who<input placeholder="[name]" /></label>
            <label>next step<input placeholder="[next step]" /></label>
            <label>due<input placeholder="[date]" /></label>
          </div>
        </div>
        <button type="button" className="button button-primary button-compact" style={{ marginTop: "16px" }}>
          save
        </button>
      </article>
    </>
  );
}

export function GoalsDashboard() {
  return (
    <>
      <div className="studio-stats-3">
        <article className="glass-card admin-stat" style={{ textAlign: "center", justifyItems: "center" }}>
          <DonutChart centerValue="[%]" segments={[{ color: "#1F56BD", dash: "172 104", offset: "0" }]} />
          <strong style={{ fontSize: "24px" }}>revenue goal</strong>
          <p>₹ [earned] of ₹ [target] by [date]</p>
        </article>

        <article className="glass-card admin-stat">
          <strong style={{ fontSize: "24px" }}>projects goal</strong>
          <p>[n] of [n] shipped by [date]</p>
          <div style={{ display: "flex", gap: "8px", marginTop: "10px" }}>
            {[true, true, true, false, false, false].map((done, idx) => (
              <i key={idx} style={{ flex: 1, height: "16px", borderRadius: "99px", background: done ? "#1F56BD" : "rgba(255,255,255,.7)" }} />
            ))}
          </div>
          <p style={{ marginTop: "8px" }}>dr telecommunication · bharat money book · crumb and confetti</p>
        </article>

        <article className="glass-card admin-stat">
          <strong style={{ fontSize: "24px" }}>mailer goal</strong>
          <p>[n] of [n] client updates sent this month</p>
          <div className="progress-bar-track" style={{ marginTop: "12px" }}>
            <div className="progress-bar-fill" style={{ width: "55%" }} />
          </div>
          <p style={{ marginTop: "8px" }}>assistant drafts, you approve, then it sends.</p>
        </article>
      </div>

      <div className="studio-row-2-1">
        <article className="glass-card admin-panel">
          <header><h2>revenue path</h2><span>sample shape · dashed line is the goal</span></header>
          <SampleAreaChart labels={["jul", "aug", "sep", "oct", "nov", "dec"]} withGoal gradientId="goals-area" />
        </article>

        <article className="glass-card admin-panel">
          <header><h2>projects</h2><span>sample shape</span></header>
          {[
            ["dr telecommunication", "live", "chip-blue", "100%"],
            ["bharat money book", "in build", "", "60%"],
            ["crumb and confetti", "in build", "", "35%"],
            ["[next project]", "planned", "chip-light", "5%"],
          ].map(([name, status, tone, width]) => (
            <div key={name} style={{ marginBottom: "16px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: "14px", marginBottom: "6px" }}>
                <span>{name}</span>
                <span className={`chip ${tone}`}>{status}</span>
              </div>
              <div className="progress-bar-track">
                <div className="progress-bar-fill" style={{ width }} />
              </div>
            </div>
          ))}
        </article>
      </div>

      <div className="studio-row-2-1">
        <article className="glass-card admin-panel">
          <header><h2>mailer assistant</h2><span>you approve every email</span></header>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div style={{ alignSelf: "flex-end", maxWidth: "78%", background: "#0C1B3A", color: "#fff", borderRadius: "20px 20px 6px 20px", padding: "14px 18px", fontWeight: 600, fontSize: "14px" }}>
              send dr telecommunication the staging link and tell them what I still need from them.
            </div>
            <div style={{ background: "rgba(255,255,255,.58)", border: "1px solid #fff", borderRadius: "20px 20px 20px 6px", padding: "18px" }}>
              <b>draft ready for [client name]</b>
              <div className="kanban-card" style={{ marginTop: "10px" }}>
                <b>subject: [subject]</b>
                <p>[greeting], [staging link line]. to finish I still need: [list of what is missing]. [sign-off]</p>
              </div>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                <span className="chip chip-blue">staging link</span>
                <span className="chip chip-light">content checklist</span>
                <span className="chip chip-light">invoice [no]</span>
              </div>
            </div>
          </div>
        </article>

        <article className="glass-card admin-panel">
          <header><h2>send queue</h2><span>sample rows</span></header>
          {[
            ["A", "[client]", "[what the assistant prepared]", "ready", "chip-blue"],
            ["B", "[client]", "[what the assistant prepared]", "review", "chip-sun"],
            ["C", "[client]", "[what the assistant prepared]", "draft", "chip-light"],
          ].map(([mark, who, sub, status, tone]) => (
            <div className="data-row" key={mark}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <span className="avatar-mark">{mark}</span>
                <div><b>{who}</b><small>{sub}</small></div>
              </div>
              <span className={`chip ${tone}`}>{status}</span>
            </div>
          ))}
        </article>
      </div>
    </>
  );
}
