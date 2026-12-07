import Link from "next/link";
import { PageFrame } from "@/components/site/page-frame";
import { ScriptLine } from "@/components/site/brand";
import { GlassCard } from "@/components/ui";
import { projects } from "@/lib/mock";

function JourneySvg() {
  return (
    <svg
      viewBox="0 0 1100 300"
      width="100%"
      role="img"
      aria-label="your project journey: brief and design done, build in progress, then review and launch"
      style={{ display: "block" }}
    >
      <defs>
        <filter id="ds-client">
          <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#0C1B3A" floodOpacity=".28" />
        </filter>
      </defs>
      <ellipse cx="210" cy="248" rx="90" ry="20" fill="#fff" opacity=".38" />
      <ellipse cx="450" cy="62" rx="80" ry="18" fill="#fff" opacity=".38" />
      <ellipse cx="700" cy="256" rx="108" ry="22" fill="#fff" opacity=".38" />
      <ellipse cx="930" cy="44" rx="88" ry="18" fill="#fff" opacity=".38" />

      <path
        d="M90 200 C130 185 250 111.7 330 110 C410 108.3 490 190.8 570 190 C650 189.2 736.7 108.3 810 105 C883.3 101.7 976.7 159.2 1010 170"
        fill="none"
        stroke="#fff"
        strokeWidth="5"
        strokeDasharray="1 13"
        strokeLinecap="round"
      />
      <path
        d="M90 200 C170 165 260 111 330 110 C410 109 490 190 570 190 C595 190 615 184 631 177"
        fill="none"
        stroke="#1F56BD"
        strokeWidth="7"
        strokeLinecap="round"
      />

      <circle cx="90" cy="200" r="26" fill="#1F56BD" stroke="#fff" strokeWidth="4" />
      <path d="M80 199 l7 7 13-14" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <text x="90" y="262" fontSize="20" fontWeight="800" fill="#0C1B3A" textAnchor="middle">brief</text>
      <text x="90" y="282" fontSize="14" fontWeight="600" fill="#1d2c4a" textAnchor="middle">12 Nov</text>

      <circle cx="330" cy="110" r="26" fill="#1F56BD" stroke="#fff" strokeWidth="4" />
      <path d="M320 109 l7 7 13-14" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <text x="330" y="172" fontSize="20" fontWeight="800" fill="#0C1B3A" textAnchor="middle">design</text>
      <text x="330" y="192" fontSize="14" fontWeight="600" fill="#1d2c4a" textAnchor="middle">19 Nov</text>

      <circle cx="570" cy="190" r="40" fill="#fff" opacity=".45" />
      <circle cx="570" cy="190" r="26" fill="#FFD66B" stroke="#fff" strokeWidth="4" />
      <text x="570" y="252" fontSize="20" fontWeight="800" fill="#0C1B3A" textAnchor="middle">build</text>
      <text x="570" y="272" fontSize="14" fontWeight="600" fill="#1d2c4a" textAnchor="middle">27 Nov</text>

      <circle cx="810" cy="105" r="26" fill="#fff" fillOpacity=".85" stroke="#fff" strokeWidth="4" />
      <text x="810" y="167" fontSize="20" fontWeight="800" fill="#0C1B3A" textAnchor="middle">review</text>
      <text x="810" y="187" fontSize="14" fontWeight="600" fill="#1d2c4a" textAnchor="middle">04 Dec</text>

      <circle cx="1010" cy="170" r="26" fill="#fff" fillOpacity=".85" stroke="#fff" strokeWidth="4" />
      <path d="M1004 180 v-22 M1004 158 l16 6-16 7" fill="none" stroke="#0C1B3A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <text x="1010" y="232" fontSize="20" fontWeight="800" fill="#0C1B3A" textAnchor="middle">launch</text>
      <text x="1010" y="252" fontSize="14" fontWeight="600" fill="#1d2c4a" textAnchor="middle">10 Dec</text>

      <g transform="translate(631 171) rotate(3) scale(1.1) translate(-37.5 -35)" filter="url(#ds-client)">
        <path d="M73.5 1L.8 32.7 28.6 40z" fill="#8FD0FF" />
        <path d="M73.5 1L28.6 40l14.1 19.5z" fill="#4F93E8" />
        <path d="M28.6 40l8.1 28.5 6-9z" fill="#1F56BD" />
      </g>
      <rect x="574" y="114" width="112" height="30" rx="15" fill="#0C1B3A" />
      <text x="630" y="134" fontSize="13" fontWeight="800" fill="#fff" textAnchor="middle">you are here</text>
    </svg>
  );
}

export default async function ClientProgressPage({
  params,
}: {
  params: Promise<{ project: string }>;
}) {
  const { project } = await params;
  const data = projects.find((p) => p.id === project) ?? projects[0];

  return (
    <PageFrame nav="client" active="progress" projectId={project} footer="logo">
      <div className="page-content">
        <header className="page-intro page-intro-dark" style={{ marginBottom: "28px" }}>
          <ScriptLine>your project</ScriptLine>
          <h1 style={{ fontSize: "clamp(42px, 5.5vw, 68px)", color: "#0C1B3A" }}>
            {data.name.toLowerCase()}
          </h1>
          <p className="lead">Deepak R. · started 12 Nov · target launch {data.launchDate}</p>
        </header>

        <GlassCard className="journey-card">
          <div className="journey-header">
            <div>
              <h2>your journey</h2>
              <p style={{ marginTop: "4px", fontSize: "15px" }}>64% of the way to launch. next stop: review.</p>
            </div>
            <span className="chip">in {data.stage}</span>
          </div>
          <JourneySvg />
        </GlassCard>

        <div className="client-grid">
          <GlassCard>
            <h2 style={{ fontSize: "24px", marginBottom: "8px" }}>waiting on you</h2>
            <div className="client-row">
              <div>
                <b>shop photos &amp; final gst details</b>
                <small>due 29 Nov</small>
              </div>
              <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                <span className="chip chip-sun">waiting</span>
                <Link className="button button-secondary button-compact" href={`/client/${project}/deliverables`}>
                  upload
                </Link>
              </div>
            </div>
            <div className="client-row">
              <div>
                <b>feedback on counter pos layout</b>
                <small>due 03 Dec</small>
              </div>
              <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                <span className="chip chip-sun">waiting</span>
                <Link className="button button-secondary button-compact" href="/contact">
                  reply
                </Link>
              </div>
            </div>
          </GlassCard>

          <GlassCard>
            <h2 style={{ fontSize: "24px", marginBottom: "10px" }}>next up</h2>
            <p style={{ fontSize: "16px", lineHeight: 1.55 }}>
              <b>interactive staging review</b> due 04 Dec. I will send a preview link once testing wraps.
            </p>
            <Link className="button button-secondary button-compact" href="/contact" style={{ marginTop: "20px" }}>
              message Yatin
            </Link>
          </GlassCard>
        </div>

        <div id="invoices" className="client-grid">
          <GlassCard>
            <h2 style={{ fontSize: "24px", marginBottom: "8px" }}>milestones</h2>
            {[
              ["kickoff brief & inventory audit", "12 Nov", "done", "chip-blue"],
              ["wireframes & glass counter ui", "19 Nov", "done", "chip-blue"],
              ["imei lookup & gst billing build", "27 Nov", "in progress", ""],
              ["launch checklist & training", "10 Dec", "next", "chip-light"],
            ].map(([title, due, status, tone]) => (
              <div className="client-row" key={title}>
                <div>
                  <b>{title}</b>
                  <small>{due}</small>
                </div>
                <span className={`chip ${tone}`}>{status}</span>
              </div>
            ))}
          </GlassCard>

          <GlassCard>
            <h2 style={{ fontSize: "24px", marginBottom: "10px" }}>latest update</h2>
            <p style={{ fontSize: "16px", lineHeight: 1.55 }}>
              27 Nov · Added live IMEI search with low-stock warnings and counter GST totals. Tablet billing polish is next.
            </p>
          </GlassCard>
        </div>

        <div className="hero-actions actions-center" style={{ marginTop: "36px" }}>
          <Link className="button button-primary" href={`/client/${project}/deliverables`}>
            see what you get
          </Link>
          <Link className="button button-secondary" href="/contact">
            message Yatin
          </Link>
        </div>
      </div>
    </PageFrame>
  );
}
