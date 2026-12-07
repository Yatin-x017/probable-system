import { notFound } from "next/navigation";
import { Actions, PageFrame, PageIntro } from "@/components/site/page-frame";
import { GlassCard } from "@/components/ui";

type CaseStudy = {
  title: string;
  type: string;
  image: string;
  summary: string;
  role: string;
  timeline: string;
  result: string;
  brief: string;
  process: string;
  outcome: string;
  next: string;
};

const projects: Record<string, CaseStudy> = {
  "dr-telecommunication": {
    title: "DR Telecommunication",
    type: "inventory and POS",
    image: "/media/projects/dr-telecommunication.svg",
    summary: "Fast IMEI stock lookup and GST counter billing built for a busy retail phone shop in Delhi.",
    role: "Product design, frontend & billing workflow architecture",
    timeline: "3 weeks (brief to shop counter rollout)",
    result: "Replaced spreadsheet stock lists with instant IMEI lookup and clean counter invoicing.",
    brief:
      "DR Telecommunication manages hundreds of smartphones and accessories across changing supplier prices. Looking up serial numbers, checking stock counts, and creating clear GST invoices at the counter took too many manual steps.",
    process:
      "I shadowed the counter billing flow, stripped away cluttered ERP menus, and built a focused two-pane workspace: searchable IMEI stock with low-stock alerts on the left, and live GST counter billing on the right.",
    outcome:
      "Staff can scan or search any handset model in seconds, spot low-stock accessories early, and print clean invoices without switching between notebooks and spreadsheets.",
    next: "bharat-money-book",
  },
  "bharat-money-book": {
    title: "Bharat Money Book",
    type: "ledger app",
    image: "/media/projects/bharat-money-book.svg",
    summary: "Offline-friendly daily cashbook and udhar ledger designed for small Indian shop owners.",
    role: "UI/UX design, component system & ledger views",
    timeline: "4 weeks (design + core workflow build)",
    result: "Clear cash-in, cash-out, and party due balances accessible right from a phone browser.",
    brief:
      "Many shopkeepers still reconcile supplier payments and customer credit across paper bahi-khata notebooks, making month-end totals slow and error-prone.",
    process:
      "I designed high-contrast cashflow cards, single-tap cash-in/out entry, party credit lists with WhatsApp reminder cues, and weekly trend bars that stay readable on low-end mobile screens.",
    outcome:
      "Owners can check net cash balance at a glance, spot overdue party accounts quickly, and keep records backed up even on spotty shop Wi-Fi.",
    next: "crumb-and-confetti",
  },
  "crumb-and-confetti": {
    title: "Crumb and Confetti",
    type: "cafe reservation template",
    image: "/media/projects/crumb-and-confetti.svg",
    summary: "Warm editorial menu showcase and instant table booking flow for an artisan cafe & bakery.",
    role: "Brand palette, copywriting & responsive web design",
    timeline: "2 weeks (visual concept to interactive template)",
    result: "Moved table inquiries and custom cake requests out of late-night DMs into a simple slot picker.",
    brief:
      "Independent cafes lose orders when customers can only check daily specials on Instagram stories or wait for manual replies to book a weekend table.",
    process:
      "I paired sunlit typography and scannable morning bake cards with a distraction-free party size & time slot selector built for thumbs first.",
    outcome:
      "Guests can browse fresh menu items, pick an open table slot in two taps, and submit celebration cake pre-orders clearly.",
    next: "yats-tools",
  },
  "yats-tools": {
    title: "Yats Web Tools",
    type: "portfolio & web kit",
    image: "/media/projects/yats-tools.svg",
    summary: "A shared liquid-glass client portal, quote checkout, and milestone tracker powering yats projects.",
    role: "Solo design & full Next.js frontend engineering",
    timeline: "Ongoing studio platform",
    result: "Gives every small-business client one link for fixed quotes, staging previews, and handover files.",
    brief:
      "Freelance projects easily get lost in email attachments, confusing PDFs, and unclear payment steps.",
    process:
      "I built an integrated suite combining brief intake, clear rupee quotes, live 5-stage progress curves, deliverable libraries, and automated multi-viewport QA checks.",
    outcome:
      "Clients follow every milestone asynchronously in plain language without needing extra tools or accounts.",
    next: "dr-telecommunication",
  },
};

export function generateStaticParams() {
  return Object.keys(projects).map((slug) => ({ slug }));
}

export default async function WorkDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects[slug];
  if (!project) notFound();
  const next = projects[project.next];

  return (
    <PageFrame active="work">
      <div className="page-content case-study">
        <PageIntro script="case study" title={project.title.toLowerCase()} subtitle={project.summary} />

        <div className="case-image">
          <img src={project.image} alt={`${project.title} interface preview`} />
        </div>

        <div className="case-facts">
          <GlassCard>
            <h2>role</h2>
            <p>{project.role}</p>
          </GlassCard>
          <GlassCard>
            <h2>timeline</h2>
            <p>{project.timeline}</p>
          </GlassCard>
          <GlassCard>
            <h2>result</h2>
            <p>{project.result}</p>
          </GlassCard>
        </div>

        <GlassCard className="case-story">
          <h2>the brief</h2>
          <p>{project.brief}</p>
          <h2>the process</h2>
          <p>{project.process}</p>
          <h2>the outcome</h2>
          <p>{project.outcome}</p>
        </GlassCard>

        <Actions
          align="center"
          primary={`next project: ${next.title.toLowerCase()}`}
          primaryHref={`/work/${project.next}`}
          secondary="start yours"
          secondaryHref="/start"
        />
      </div>
    </PageFrame>
  );
}
