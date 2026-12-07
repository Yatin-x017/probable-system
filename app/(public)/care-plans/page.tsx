import { Actions, PageFrame, PageIntro } from "@/components/site/page-frame";
import { GlassCard } from "@/components/ui";

const plans = [
  {
    name: "essential care",
    price: "₹ 2,500 / month",
    summary: "Hosting checks, backups and security updates.",
    items: ["uptime monitoring", "weekly off-site backups", "ssl and domain checks", "1 small text edit a month"],
  },
  {
    name: "standard care",
    price: "₹ 5,000 / month",
    summary: "Regular content changes plus speed and search tune-ups.",
    items: ["everything in essential", "up to 4 page or menu updates", "monthly speed check", "priority email reply"],
  },
  {
    name: "retainer care",
    price: "₹ 10,000 / month",
    summary: "Ongoing design and feature work for growing tools and sites.",
    items: ["everything in standard", "dedicated monthly build hours", "new sections or form flows", "quarterly review call"],
  },
];

export default function CarePlansPage() {
  return (
    <PageFrame active="services">
      <div className="page-content">
        <PageIntro
          align="left"
          script="after launch"
          title="care plans"
          subtitle="Optional monthly care so your site stays fast, backed up and up to date."
        />
        <div className="service-grid">
          {plans.map((plan) => (
            <GlassCard key={plan.name} className="offer-card">
              <h2>{plan.name}</h2>
              <p>{plan.summary}</p>
              <ul>
                {plan.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <span className="price-chip">{plan.price}</span>
            </GlassCard>
          ))}
        </div>
        <Actions primary="start a project" primaryHref="/start" secondary="ask about care" secondaryHref="/contact" />
      </div>
    </PageFrame>
  );
}
