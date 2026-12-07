import { PageFrame, PageIntro } from "@/components/site/page-frame";
import { GlassCard } from "@/components/ui";

const sections = [
  [
    "what I collect",
    "When you send a project brief or contact message, I collect your name, email address, business name, city, and project notes. When you pay a deposit, payment details stay directly on Razorpay's hosted checkout — I never store card numbers or UPI PINs.",
  ],
  [
    "why I use it",
    "Only to reply to your inquiry, prepare your fixed quote, share progress links inside the client portal, and issue invoices or payment receipts.",
  ],
  [
    "how long it stays",
    "Inquiry records remain until a project wraps up or you ask me to remove them. Invoices and payment records are retained only as needed for accounting compliance in India.",
  ],
  [
    "your choices",
    "Under India's DPDP framework, you can ask at any time to review, update, or erase the personal details attached to your brief or client profile — no forms or friction.",
  ],
  [
    "contact",
    "Write directly to Yatin at yatinx017@gmail.com for any data access or deletion request.",
  ],
];

export default function PrivacyPage() {
  return (
    <PageFrame>
      <div className="page-content legal-page">
        <PageIntro script="plain words" title="privacy" subtitle="what I keep and why." />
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
