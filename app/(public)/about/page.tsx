import Link from "next/link";
import { PageFrame } from "@/components/site/page-frame";
import { Container, ScriptLine } from "@/components/site/brand";
import { PaperPlaneFlight } from "@/components/site/paper-plane-flight";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { AboutBento } from "@/components/site/about-bento";
import BookCarousel3D from "@/components/site/book-carousel-3d";

const faqItems = [
  {
    id: "cost",
    question: "how much does a website cost?",
    answer: "Every project starts with a fixed quote — no surprise hourly bills. A typical small-business website starts around ₹ 25,000, split 50 % deposit and 50 % on launch. App and tool projects are priced to scope.",
  },
  {
    id: "outside-country",
    question: "do you work with businesses outside India?",
    answer: "Yes. I work async over shared progress links, screen recordings and plain email, so time zones are no obstacle. Quotes for international clients are in USD or EUR on request.",
  },
  {
    id: "update-myself",
    question: "can I update the site myself?",
    answer: "Yes. Every build includes a simple content editor so you can change words, prices and photos anytime — no developer needed for day-to-day updates.",
  },
  {
    id: "google",
    question: "will my site show up on Google?",
    answer: "Yes. Clean semantic markup, fast page loads and local metadata are built in from day one. I also set up a Google Business Profile and submit the sitemap so Google can index you quickly.",
  },
  {
    id: "apps",
    question: "do you build apps as well as websites?",
    answer: "Yes — bespoke web apps, inventory trackers, booking flows and ledger tools built for small teams. If you can describe the workflow, I can build a lightweight tool around it.",
  },
  {
    id: "two-languages",
    question: "can my website be in two languages?",
    answer: "Yes. I build clean language toggles — usually English and Hindi, or whichever pair you need — without messy auto-translation. Each page has its own URL so Google indexes both versions.",
  },
];

export default function AboutPage() {
  return (
    <PageFrame active="about">
      <div className="about-plane-stage">
        <PaperPlaneFlight variant="about" overlay />
        <section className="about-hero">
          <div className="polaroid">
            <div className="photo-placeholder">
              <svg width="100" height="100" viewBox="0 0 80 80" fill="none" aria-label="Yatin's avatar">
                <circle cx="40" cy="40" r="40" fill="url(#avatar-grad-about)" />
                <circle cx="40" cy="32" r="14" fill="rgba(255,255,255,0.9)" />
                <ellipse cx="40" cy="68" rx="22" ry="16" fill="rgba(255,255,255,0.9)" />
                <defs>
                  <linearGradient id="avatar-grad-about" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#4F93E8" />
                    <stop offset="1" stopColor="#1F56BD" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <p>Yatin</p>
          </div>
          <div className="about-copy">
            <ScriptLine>about me</ScriptLine>
            <h1>
              Hi, I&apos;m Yatin. I design and build fast, clear websites for small businesses, so the right customers can find you, call, book or order.
            </h1>
            <Link className="work-pill-btn" href="/contact">
              work with me
              <span className="work-pill-arrow" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </Link>
          </div>
        </section>

        <AboutBento />

        <section className="public-section sky-band" id="books-read">
          <Container>
            <ScriptLine size="page">on the shelf</ScriptLine>
            <h2>books I&apos;ve read</h2>
            <p className="section-subtitle">
              Design, typography, creative process, and craft books that shaped how I think about interfaces.
            </p>
            <div style={{ marginTop: "32px" }}>
              <BookCarousel3D />
            </div>
          </Container>
        </section>

        <section className="faq-section">
          <Container>
            <h2>frequently asked questions</h2>
            <FaqAccordion items={faqItems} defaultOpen={0} />
          </Container>
        </section>
      </div>

      <section className="about-cta">
        <div>
          <h2>let&apos;s build</h2>
          <ScriptLine size="home" tone="dark">something clear.</ScriptLine>
        </div>
        <Link className="cta-tilted" href="/start">
          start a project
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
            <path d="M7 17L17 7M8 7h9v9" />
          </svg>
        </Link>
      </section>
    </PageFrame>
  );
}
