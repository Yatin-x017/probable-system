import Link from "next/link";
import { Actions, PageFrame } from "@/components/site/page-frame";
import { Container, Plane, ScriptLine } from "@/components/site/brand";
import { PaperPlaneFlight } from "@/components/site/paper-plane-flight";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { HobbiesStrip, type HobbyItem } from "@/components/site/hobbies-strip";
import { getForcedState } from "@/lib/forced-state";

const featuredWebsites = [
  { slug: "dr-telecommunication", title: "DR Telecommunication", type: "inventory and POS", location: "telecom shop, Delhi", art: "project-art-blue", image: "/media/projects/dr-telecommunication.svg" },
  { slug: "bharat-money-book", title: "Bharat Money Book", type: "ledger app", location: "finance tool, India", art: "project-art-night", image: "/media/projects/bharat-money-book.svg" },
  { slug: "crumb-and-confetti", title: "Crumb and Confetti", type: "cafe reservation template", location: "cafe & bakery, Mumbai", art: "project-art-sun", image: "/media/projects/crumb-and-confetti.svg" },
  { slug: "yats-tools", title: "Yats Web Tools", type: "portfolio & web kit", location: "design studio, India", art: "project-art-deep", image: "/media/projects/yats-tools.svg" },
];

const featuredApps = [
  { name: "Bharat Money Book", tag: "ledger app", tone: "blue", icon: "ledger" },
  { name: "DR Telecommunication POS", tag: "billing & IMEI", tone: "night", icon: "pos" },
  { name: "Crumb & Confetti booking", tag: "reservations", tone: "sun", icon: "calendar" },
  { name: "stock & inventory tracker", tag: "inventory", tone: "sky", icon: "scan" },
  { name: "Yats client portal", tag: "live progress", tone: "deep", icon: "portal" },
];

const steps = [
  ["tell me about your business", "I usually reply within 24–48 hours."],
  ["get a fixed quote", "You get a clear price before anything is built."],
  ["I design and build it", "You see progress and give feedback."],
  ["launch", "Your site goes live, with optional monthly care."],
];

const services = [
  { title: "websites", text: "Fast pages, search-ready, built to take bookings and orders.", art: "websites" },
  { title: "brand identity", text: "Logo, colours and type that make a small shop look established.", art: "palette" },
  { title: "business tools", text: "Inventory, billing and ledgers tailored to how you work.", art: "tools" },
];

const expectations = [
  {
    title: "fixed price before work starts",
    text: "You see a clear rupee quote and milestone split upfront — no surprise hourly bills.",
    icon: "quote",
  },
  {
    title: "regular preview links",
    text: "Follow progress live inside your client portal and leave direct notes at each milestone.",
    icon: "preview",
  },
  {
    title: "built for speed & Google",
    text: "Clean semantic markup, crisp mobile layouts, and local search basics tuned from day one.",
    icon: "speed",
  },
  {
    title: "you own everything",
    text: "Domain, code repository, brand files, and content stay in your name with zero lock-in.",
    icon: "own",
  },
];

const hobbies: HobbyItem[] = [
  {
    id: "music",
    title: "music & records",
    meta: "Listening through full albums, ambient synths, and game soundtracks while sketching.",
    art: "music",
    href: "/hobbies",
  },
  {
    id: "chess",
    title: "chess",
    meta: "Daily rapid games that sharpen pattern recognition and thinking a few moves ahead.",
    art: "chess",
    href: "/hobbies",
  },
  {
    id: "elden-ring",
    title: "video games like elden ring",
    meta: "Drawn to open worlds built around atmosphere, visual storytelling, and zero clutter.",
    art: "elden",
    href: "/hobbies",
  },
  {
    id: "design",
    title: "paper planes & motion tools",
    meta: "Weekend motion experiments, folded paper geometry, and interactive web physics.",
    art: "type",
    href: "/hobbies",
  },
];

const homeFaqItems = [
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

function ServiceArt({ type }: { type: string }) {
  if (type === "palette") {
    return (
      <div className="service-open-art palette-art" aria-hidden="true">
        <span className="palette-dot" style={{ background: "#0C1B3A" }} />
        <span className="palette-dot" style={{ background: "#1F56BD" }} />
        <span className="palette-dot" style={{ background: "#8FD0FF" }} />
        <span className="palette-dot" style={{ background: "#FFD66B" }} />
      </div>
    );
  }
  if (type === "tools") {
    return (
      <div className="service-open-art" aria-hidden="true">
        <svg width="208" height="118" viewBox="0 0 220 128" fill="none">
          <rect x="2" y="2" width="216" height="124" rx="16" fill="rgba(255,255,255,.92)" stroke="#0C1B3A" strokeWidth="2.5" />
          <rect x="16" y="18" width="188" height="12" rx="6" fill="#E0ECFC" />
          <rect x="16" y="42" width="188" height="12" rx="6" fill="#8FD0FF" />
          <rect x="16" y="66" width="188" height="12" rx="6" fill="#E0ECFC" />
          <rect x="16" y="90" width="96" height="12" rx="6" fill="#4F93E8" />
        </svg>
      </div>
    );
  }
  return (
    <div className="service-open-art" aria-hidden="true">
      <svg width="208" height="118" viewBox="0 0 220 128" fill="none">
        <rect x="2" y="2" width="216" height="124" rx="16" fill="rgba(255,255,255,.92)" stroke="#0C1B3A" strokeWidth="2.5" />
        <rect x="16" y="18" width="116" height="14" rx="7" fill="#4F93E8" />
        <rect x="16" y="46" width="188" height="10" rx="5" fill="#E0ECFC" />
        <rect x="16" y="66" width="150" height="10" rx="5" fill="#E0ECFC" />
      </svg>
    </div>
  );
}

function AppTileArt({ tone, icon }: { tone: string; icon: string }) {
  const bg =
    tone === "night"
      ? "linear-gradient(155deg, #1E325C, #0C1B3A)"
      : tone === "blue"
        ? "linear-gradient(155deg, #8FD0FF, #1F56BD)"
        : tone === "deep"
          ? "linear-gradient(155deg, #4F93E8, #1F56BD)"
          : tone === "sun"
            ? "linear-gradient(155deg, #FFF1BF, #FFD66B)"
            : "linear-gradient(155deg, #FFFFFF, #CBE2FB)";
  const stroke = tone === "sky" || tone === "sun" ? "#0C1B3A" : "#FFFFFF";
  return (
    <span className="app-squircle-tile" style={{ background: bg }} aria-hidden="true">
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        {icon === "ledger" && (
          <>
            <rect x="5" y="3" width="14" height="18" rx="3" />
            <path d="M9 8h6M9 12h4M10 17h4" />
          </>
        )}
        {icon === "pos" && (
          <>
            <rect x="3" y="4" width="18" height="14" rx="3" />
            <path d="M8 21h8M12 18v3M7 10h5M7 13h10" />
          </>
        )}
        {icon === "calendar" && (
          <>
            <rect x="4" y="5" width="16" height="15" rx="3" />
            <path d="M8 3v4M16 3v4M4 10h16M9 14h2M13 14h2" />
          </>
        )}
        {icon === "scan" && (
          <>
            <path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M4 16v2a2 2 0 0 0 2 2h2M16 20h2a2 2 0 0 0 2-2v-2" />
            <path d="M7 12h10" />
          </>
        )}
        {icon === "portal" && (
          <>
            <path d="M21 12.2 3.6 5.4l2.7 6.8-2.7 6.4L21 12.2Zm-14.7 0H13" />
          </>
        )}
      </svg>
    </span>
  );
}

function SmallIcon({ name }: { name: string }) {
  return (
    <span className="expect-open-icon" aria-hidden="true">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {name === "quote" && (
          <>
            <rect x="4" y="3" width="16" height="18" rx="3" />
            <path d="M8 8h8M8 12h8M8 16h5" />
          </>
        )}
        {name === "preview" && (
          <>
            <path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12Z" />
            <circle cx="12" cy="12" r="2.8" />
          </>
        )}
        {name === "speed" && <path d="M13 2 4.5 13.5H12L11 22l8.5-11.5H12L13 2Z" />}
        {name === "own" && (
          <>
            <path d="m9.5 12.5 1.8 1.8 3.6-3.8" />
            <path d="M12 3 4 6.5v5.3c0 5 3.4 8.6 8 9.8 4.6-1.2 8-4.8 8-9.8V6.5L12 3Z" />
          </>
        )}
      </svg>
    </span>
  );
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ state?: string }>;
}) {
  const state = await getForcedState(searchParams);

  return (
    <PageFrame active="home" forceCookie={state === "cookie"}>
      {state === "old-browser" && (
        <div className="container" style={{ paddingTop: "20px" }}>
          <div className="unsynced-banner" role="status">
            <span>your browser is missing modern glass blur support — showing high-contrast fallback cards.</span>
          </div>
        </div>
      )}

      {/* 1. Hero */}
      <section className="home-hero">
        <Container className="home-hero-inner">
          <div className="home-copy">
            <p className="eyebrow">hey, I&apos;m Yatin</p>
            <h1>websites</h1>
            <ScriptLine size="home">that get you found</ScriptLine>
            <p className="home-lead hero-lead-light">
              I design and build fast, clear websites for small businesses, so the right customers can find you, call, book or order.
            </p>
            <Actions
              primary="see my work"
              primaryHref="/work"
              secondary="get a free website review"
              secondaryHref="/contact"
            />
            <div className="hero-based-meta hero-meta-light">
              <span>based in India</span>
              <span>working globally</span>
            </div>
          </div>
          <div className="home-orbit" aria-label="web, brand, seo, menu and booking">
            <span className="home-ring ring-one" />
            <span className="home-ring ring-two" />
            <span className="orbit-label orbit-web">web</span>
            <span className="orbit-label orbit-brand">brand</span>
            <span className="orbit-label orbit-seo">seo</span>
            <span className="orbit-label orbit-menu">menu</span>
            <span className="orbit-label orbit-book">book</span>
            <span className="center-tile">
              <Plane size={76} />
            </span>
          </div>
        </Container>
      </section>

      {/* Calligraphy Paper Plane flying into the sections */}
      <PaperPlaneFlight variant="home" />

      {/* 2. Websites I've built. */}
      <section className="public-section sky-band" id="websites">
        <Container>
          <ScriptLine size="page">selected work</ScriptLine>
          <h2>websites I&apos;ve built.</h2>
          <p className="section-subtitle">Websites and tools for retail shops, cafes, telecom dealers, and food businesses.</p>
          <div className="project-grid">
            {featuredWebsites.map((project, idx) => (
              <Link className="project-link" key={`${project.slug}-${idx}`} href={`/work/${project.slug}`}>
                <article className={`project-card ${project.art}`}>
                  <div className="project-card-top">
                    <span className="project-preview">
                      <img src={project.image} alt={`${project.title} preview`} />
                    </span>
                    <span className="project-arrow-badge" aria-hidden="true">↗</span>
                  </div>
                  <div className="project-card-foot">
                    <div>
                      <h3>{project.title}</h3>
                      <p>{project.location}</p>
                    </div>
                    <span className="project-open">{project.type}</span>
                  </div>
                </article>
              </Link>
            ))}
          </div>
          <div className="section-foot-link">
            <Link className="sky-text-link" href="/work">
              see all work →
            </Link>
          </div>
        </Container>
      </section>

      {/* 3. Apps I've made (open icons, no bento cards) */}
      <section className="public-section sky-band" id="apps">
        <Container>
          <ScriptLine size="page">small tools</ScriptLine>
          <h2>apps I&apos;ve made</h2>
          <p className="section-subtitle">Practical digital companions built for everyday shop counters.</p>
          <div className="apps-shelf">
            {featuredApps.map((app) => (
              <Link className="app-squircle-item app-squircle-light" key={app.name} href="/work">
                <AppTileArt tone={app.tone} icon={app.icon} />
                <h3>{app.name}</h3>
                <span className="app-squircle-tag">{app.tag}</span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. How it works (open connected steps, no enclosing bento box) */}
      <section className="public-section sky-band" id="how-it-works">
        <Container>
          <ScriptLine size="page">step by step</ScriptLine>
          <h2>how it works</h2>
          <div className="process-open-grid process-connected">
            <svg className="process-connector" viewBox="0 0 1000 36" preserveAspectRatio="none" aria-hidden="true">
              <path d="M 48 20 Q 220 4, 360 20 T 660 20 T 940 20" fill="none" stroke="rgba(255,255,255,0.42)" strokeWidth="2" />
            </svg>
            {steps.map(([title, text], index) => (
              <article className="process-open-step" key={title}>
                <span className="step-open-num">{index + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. What I do (hairline editorial columns, no boxed cards) */}
      <section className="public-section sky-band" id="what-i-do">
        <Container>
          <ScriptLine size="page">what I make</ScriptLine>
          <h2>what I do</h2>
          <p className="section-subtitle">Websites and tools for retail shops, cafes, and service businesses across India.</p>
          <div className="services-open-grid">
            {services.map((item) => (
              <article className="service-open-col" key={item.title}>
                <ServiceArt type={item.art} />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
          <div className="section-foot-link">
            <Link className="sky-text-link" href="/services">
              see services and pricing →
            </Link>
          </div>
        </Container>
      </section>

      {/* 6. A little about me (open editorial layout, clean white dual-font typography) */}
      <section className="public-section sky-band" id="about-me">
        <Container>
          <ScriptLine size="page">about me</ScriptLine>
          <h2>a little about me</h2>
          <div className="about-open-band">
            <div className="polaroid polaroid-compact">
              <div className="photo-placeholder">
                <svg width="80" height="80" viewBox="0 0 80 80" fill="none" aria-label="Yatin's avatar">
                  <circle cx="40" cy="40" r="40" fill="url(#avatar-grad)" />
                  <circle cx="40" cy="32" r="14" fill="rgba(255,255,255,0.9)" />
                  <ellipse cx="40" cy="68" rx="22" ry="16" fill="rgba(255,255,255,0.9)" />
                  <defs>
                    <linearGradient id="avatar-grad" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#4F93E8" />
                      <stop offset="1" stopColor="#1F56BD" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <p>Yatin</p>
            </div>
            <div className="about-open-copy">
              <p className="about-open-lead">
                Hi, I&apos;m Yatin. I design and build fast, clear websites for small businesses worldwide, so the right customers can find you, call, book or order.
              </p>
              <p className="about-open-sub">
                You speak directly with the person designing and building your work — plain words, clear timelines, and calm software built around your business.
              </p>
              <div className="about-open-meta">
                <span>direct communication</span>
                <span>·</span>
                <span>fixed-price quotes</span>
                <span>·</span>
                <span>built in India</span>
              </div>
              <div className="about-home-links">
                <Link className="work-pill-btn" href="/about">
                  more about me
                  <span className="work-pill-arrow" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 7. What to expect (open hairline-divided two-column list, no boxes) */}
      <section className="public-section sky-band" id="what-to-expect">
        <Container>
          <ScriptLine size="page">in plain words</ScriptLine>
          <h2>what to expect</h2>
          <p className="section-subtitle">Clear process from brief to launch, with zero guesswork.</p>
          <div className="expect-open-grid">
            {expectations.map((item) => (
              <article className="expect-open-row" key={item.title}>
                <SmallIcon name={item.icon} />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 8. My hobbies (open hairline editorial index linking to interactive /hobbies disc cascade) */}
      <section className="public-section sky-band" id="hobbies">
        <Container>
          <ScriptLine size="page">off the clock</ScriptLine>
          <h2>my hobbies</h2>
          <p className="section-subtitle">Music, chess, and worlds like elden ring — what keeps my eye sharp away from client work.</p>
          <HobbiesStrip items={hobbies} />
          <div className="section-foot-link">
            <Link className="sky-text-link" href="/hobbies">
              explore the disc cascade →
            </Link>
          </div>
        </Container>
      </section>

      {/* 9. FAQ */}
      <section className="faq-section faq-mist-band" id="faq">
        <Container>
          <ScriptLine size="page" tone="dark">plain answers</ScriptLine>
          <h2>frequently asked questions</h2>
          <FaqAccordion items={homeFaqItems} defaultOpen={0} />
        </Container>
      </section>

      {/* 10. Let's build something clear CTA */}
      <section className="about-cta" id="start-cta">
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
