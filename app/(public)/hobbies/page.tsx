import Link from "next/link";
import { Actions, PageFrame, PageIntro } from "@/components/site/page-frame";
import { ScriptLine } from "@/components/site/brand";
import DiscCascadeCarousel, { type DiscCascadeItem } from "@/components/site/disc-cascade-carousel";
import { GlassCard } from "@/components/ui";

const HOBBY_DISCS: DiscCascadeItem[] = [
  {
    title: "music & vinyl",
    pattern: "rings",
    palette: ["#0C1B3A", "#4F93E8", "#FFD66B"],
    label: "music",
    labelStyle: "arc",
    credits: [
      { label: "on rotation", value: "synth · lo-fi · hip-hop" },
      { label: "mode", value: "headphones & late night" },
      { label: "rhythm", value: "paced for deep builds" },
    ],
    reviews: [
      { source: "studio note", quote: "every clean interface has a tempo behind it.", stars: 5 },
      { source: "late night", quote: "albums on repeat turn wireframes into rhythm.", stars: 5 },
    ],
  },
  {
    title: "chess & endgames",
    src: "/media/hobby-chess.jpg",
    alt: "Gold and obsidian chess pieces on a sculptural marble board",
    pattern: "mosaic",
    palette: ["#161C2C", "#E0ECFC", "#4F93E8"],
    label: "chess",
    labelStyle: "block",
    ink: "#ffffff",
    credits: [
      { label: "formats", value: "rapid · blitz" },
      { label: "approach", value: "patient & positional" },
      { label: "lesson", value: "plan two moves ahead" },
    ],
    reviews: [
      { source: "64 squares", quote: "the quiet move beats the flashy sacrifice.", stars: 5 },
      { source: "mindset", quote: "clear hierarchy works like a tidy board.", stars: 5 },
    ],
  },
  {
    title: "elden ring",
    src: "/media/hobby-elden-ring.jpg",
    alt: "Elden Ring Shadow of the Erdtree throne and golden tree artwork",
    pattern: "eclipse",
    palette: ["#191612", "#D9A74A", "#F6E9C9"],
    label: "elden ring",
    labelStyle: "arc",
    ink: "#F6E9C9",
    credits: [
      { label: "genre", value: "action rpg" },
      { label: "world", value: "the lands between" },
      { label: "draw", value: "explore with zero clutter" },
    ],
    reviews: [
      { source: "worldcraft", quote: "no cluttered HUD — the horizon leads you forward.", stars: 5 },
      { source: "patience", quote: "earned mastery wrapped in mist and gold.", stars: 5 },
    ],
  },
  {
    title: "game scores & ambient",
    pattern: "horizon",
    palette: ["#1F56BD", "#0C1B3A", "#8FD0FF"],
    label: "soundtracks",
    labelStyle: "arc",
    credits: [
      { label: "style", value: "orchestral & ambient" },
      { label: "use", value: "focus & UI motion" },
      { label: "feel", value: "calm under pressure" },
    ],
    reviews: [
      { source: "ear training", quote: "dynamic swells inspire spring curves and pacing.", stars: 5 },
      { source: "desk", quote: "warm synth pads fit sunlit interfaces.", stars: 5 },
    ],
  },
  {
    title: "paper craft & springs",
    pattern: "sunburst",
    palette: ["#4F93E8", "#FFFFFF", "#0C1B3A"],
    label: "yats craft",
    labelStyle: "block",
    credits: [
      { label: "playground", value: "motion & geometry" },
      { label: "medium", value: "canvas & shaders" },
      { label: "spirit", value: "simple folded forms" },
    ],
    reviews: [
      { source: "detail", quote: "tactile physics makes flat pixels feel real.", stars: 5 },
      { source: "signature", quote: "a paper plane cutting through frosted glass.", stars: 5 },
    ],
  },
];

const HOBBY_PILLARS: { tag: string; title: string; text: string; media?: string; alt?: string }[] = [
  {
    tag: "music",
    title: "soundtrack for deep work",
    text: "Listening through full records — synth, instrumental beats, and game scores that shape how my pages pace and move.",
  },
  {
    tag: "chess",
    title: "pattern & foresight",
    text: "Daily rapid games that sharpen structure, trade-offs, and thinking a few user flows ahead before writing code.",
    media: "/media/hobby-chess.jpg",
    alt: "Gold and obsidian chess pieces on a warped marble board",
  },
  {
    tag: "elden ring",
    title: "vast worlds, clean cues",
    text: "Drawn to games like elden ring where discovery replaces hand-holding and every silhouette earns its place.",
    media: "/media/hobby-elden-ring.jpg",
    alt: "Elden Ring Shadow of the Erdtree throne and golden tree artwork",
  },
];

export default function HobbiesPage() {
  return (
    <PageFrame active="hobbies">
      <div className="page-content hobbies-page">
        <PageIntro
          align="left"
          script="off the clock"
          title="hobbies"
          subtitle="Music, chess, and worlds like elden ring — what keeps my eye sharp away from client work."
        />

        <section className="hobbies-carousel-section" aria-label="interactive hobby discs">
          <div className="hobbies-carousel-shell glass-panel">
            <DiscCascadeCarousel
              items={HOBBY_DISCS}
              height="clamp(540px, 74vh, 720px)"
              discSize="clamp(168px, min(42vmin, 28vw), 320px)"
              defaultIndex={2}
              brand="yats"
              indexLabel="pick a disc"
              hint="drag, scroll or press arrows"
              planePass={true}
              background="transparent"
              color="#FFFFFF"
              serif="var(--font-manrope), Manrope, sans-serif"
              sans="var(--font-manrope), Manrope, sans-serif"
              display="var(--font-manrope), Manrope, sans-serif"
              sheen={0.72}
              frame={true}
            />
          </div>
        </section>

        <section className="hobbies-pillars-section">
          <ScriptLine size="page">more notes</ScriptLine>
          <div className="hobbies-glass-grid">
            {HOBBY_PILLARS.map((item) => (
              <GlassCard key={item.tag} className="hobby-glass-card">
                <span className="pill">{item.tag}</span>
                <div
                  className="hobby-pillar-media"
                  style={{ width: "100%", height: "180px", borderRadius: "18px", overflow: "hidden" }}
                >
                  {item.media ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={item.media}
                      alt={item.alt ?? item.tag}
                      loading="lazy"
                      style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                    />
                  ) : (
                    <svg viewBox="0 0 320 180" style={{ width: "100%", height: "100%", display: "block" }} aria-hidden="true">
                      <defs>
                        <linearGradient id="pillar-vinyl" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0" stopColor="#0C1B3A" />
                          <stop offset="0.6" stopColor="#1F56BD" />
                          <stop offset="1" stopColor="#4F93E8" />
                        </linearGradient>
                      </defs>
                      <rect width="320" height="180" fill="url(#pillar-vinyl)" />
                      <circle cx="160" cy="90" r="64" fill="none" stroke="rgba(255,255,255,.3)" strokeWidth="2.5" />
                      <circle cx="160" cy="90" r="46" fill="none" stroke="rgba(143,208,255,.58)" strokeWidth="2" />
                      <circle cx="160" cy="90" r="26" fill="#FFD66B" />
                      <circle cx="160" cy="90" r="7" fill="#0C1B3A" />
                    </svg>
                  )}
                </div>
                <h2>{item.title}</h2>
                <p>{item.text}</p>
              </GlassCard>
            ))}
          </div>
          <div className="hobbies-back-row">
            <Actions primary="more about me" primaryHref="/about" secondary="start a project" secondaryHref="/start" />
            <Link className="sky-text-link" href="/work">
              see client websites →
            </Link>
          </div>
        </section>
      </div>
    </PageFrame>
  );
}
