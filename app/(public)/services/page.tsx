import Link from "next/link";
import { Actions, PageFrame, PageIntro } from "@/components/site/page-frame";
import { PaperPlaneFlight } from "@/components/site/paper-plane-flight";
import { GlassCard } from "@/components/ui";

const offers = [
  {
    title: "websites",
    text: "Fast, search-ready sites that take bookings and orders.",
    list: ["design and build", "search setup", "booking or order forms", "launch and handover"],
    price: "from ₹ 25,000",
  },
  {
    title: "brand identity",
    text: "Logo, colours and type that make a small shop look established.",
    list: ["logo and wordmark", "colours and type", "social avatars", "brand guide"],
    price: "from ₹ 15,000",
  },
  {
    title: "business tools",
    text: "Inventory, billing and ledgers tailored to how you work.",
    list: ["inventory and billing", "ledgers and reports", "built around your process", "training and handover"],
    price: "from ₹ 40,000",
  },
];

export default function ServicesPage() {
  return (
    <PageFrame active="services">
      <div className="page-content services-page">
        <PaperPlaneFlight variant="services" overlay />
        <PageIntro
          align="left"
          script="what I make"
          title="services"
          subtitle="Three things, done properly, for small businesses."
        />
        <div className="service-grid">
          {offers.map((item) => (
            <GlassCard key={item.title} className="offer-card">
              <h2>{item.title}</h2>
              <p>{item.text}</p>
              <ul>
                {item.list.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <span className="price-chip">{item.price}</span>
            </GlassCard>
          ))}
        </div>

        <GlassCard className="care-card">
          <div>
            <h2>monthly care</h2>
            <p>Updates, backups and small changes after launch.</p>
          </div>
          <div className="care-card-actions">
            <span className="price-chip">from ₹ 2,500 / month</span>
            <Link className="button button-secondary button-compact" href="/care-plans">
              see care plans
            </Link>
          </div>
        </GlassCard>

        <Actions primary="start a project" secondary="see my work" />
      </div>
    </PageFrame>
  );
}
