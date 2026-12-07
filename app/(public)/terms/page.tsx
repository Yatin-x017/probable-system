import { PageFrame, PageIntro } from "@/components/site/page-frame";
import { GlassCard } from "@/components/ui";

const sections = [
  [
    "scope",
    "Every website, brand kit, or business tool begins with a written brief and a fixed milestone scope agreed before work starts. Requests outside the original scope are quoted separately in plain language before any extra work begins.",
  ],
  [
    "deposit and payment",
    "Standard website projects start with a ₹ 25,000 booking deposit to lock in schedule and begin design, with the remaining milestone balance due on review before final handover.",
  ],
  [
    "ownership",
    "Once final payment clears, you own the full code repository, custom graphics, typography setup, content, and domain in your own name — zero vendor lock-in.",
  ],
  [
    "monthly care",
    "Care plans are optional month-to-month support covering backups, uptime monitoring, and scheduled updates. You can pause or cancel before the next billing cycle by sending one email.",
  ],
  [
    "changes",
    "If these working terms are updated, the active date is updated here and never alters the fixed terms of an already signed project quote.",
  ],
];

export default function TermsPage() {
  return (
    <PageFrame>
      <div className="page-content legal-page">
        <PageIntro script="plain words" title="terms" subtitle="how we work together cleanly." />
        <GlassCard className="legal-card">
          {sections.map(([title, text]) => (
            <section key={title}>
              <h2>{title}</h2>
              <p>{text}</p>
            </section>
          ))}
        </GlassCard>
      </div>
    </PageFrame>
  );
}
