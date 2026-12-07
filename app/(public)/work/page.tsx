import Link from "next/link";
import { Actions, PageFrame, PageIntro } from "@/components/site/page-frame";
import { PaperPlaneFlight } from "@/components/site/paper-plane-flight";
import { GlassCard } from "@/components/ui";
import { getForcedState } from "@/lib/forced-state";

const projects = [
  { slug: "dr-telecommunication", title: "DR Telecommunication", type: "inventory and POS", location: "telecom shop, Delhi", art: "project-art-blue", image: "/media/projects/dr-telecommunication.svg" },
  { slug: "bharat-money-book", title: "Bharat Money Book", type: "ledger app", location: "finance tool, India", art: "project-art-night", image: "/media/projects/bharat-money-book.svg" },
  { slug: "crumb-and-confetti", title: "Crumb and Confetti", type: "cafe reservation template", location: "cafe & bakery, Mumbai", art: "project-art-sun", image: "/media/projects/crumb-and-confetti.svg" },
  { slug: "yats-tools", title: "Yats Web Tools", type: "portfolio & web kit", location: "design studio, India", art: "project-art-deep", image: "/media/projects/yats-tools.svg" },
];

export default async function WorkPage({
  searchParams,
}: {
  searchParams: Promise<{ state?: string }>;
}) {
  const state = await getForcedState(searchParams);

  return (
    <PageFrame active="work">
      <div className="page-content work-page">
        {state === "default" && <PaperPlaneFlight variant="work" overlay />}
        <PageIntro
          script="selected work"
          title="websites I've built"
          subtitle="Websites and tools for retail shops, cafes, telecom dealers, and food businesses."
        />

        {state === "loading" ? (
          <div className="project-grid" aria-label="loading projects">
            {[1, 2, 3, 4].map((i) => (
              <div className="project-card loading-card" key={i} />
            ))}
          </div>
        ) : state === "failed" ? (
          <GlassCard>
            <div role="alert">
              <h2>couldn&apos;t load projects</h2>
              <p style={{ marginTop: "8px", marginBottom: "20px" }}>Check your connection and try again.</p>
              <Link className="button button-primary button-compact" href="/work">
                try again
              </Link>
            </div>
          </GlassCard>
        ) : state === "empty" ? (
          <GlassCard>
            <h2>no projects yet</h2>
            <p style={{ marginTop: "8px", marginBottom: "20px" }}>
              New work lands here soon. Meanwhile, tell me about yours.
            </p>
            <Link className="button button-primary button-compact" href="/start">
              start a project
            </Link>
          </GlassCard>
        ) : (
          <>
            <div className="project-grid">
              {projects.map((project, idx) => (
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
                        <h2>{project.title}</h2>
                        <p>{project.location}</p>
                      </div>
                      <span className="project-open">{project.type}</span>
                    </div>
                  </article>
                </Link>
              ))}
            </div>

            <section className="testimonial-section">
              <h2>what clients say</h2>
              <div className="testimonial-grid">
                <GlassCard className="testimonial">
                  <span className="quote-mark" aria-hidden="true">“</span>
                  <p>Yatin built our inventory and billing system in under three weeks. It's faster than any off-the-shelf tool we tried and the team learned it on day one.</p>
                  <h3>Deepak R.</h3>
                  <p>DR Telecommunication, Delhi</p>
                </GlassCard>
                <GlassCard className="testimonial">
                  <span className="quote-mark" aria-hidden="true">“</span>
                  <p>The ledger app replaced our paper notebooks completely. Cash-in, cash-out, dues — everything is instant and I can check it on my phone.</p>
                  <h3>Suresh K.</h3>
                  <p>Bharat Money Book, India</p>
                </GlassCard>
                <GlassCard className="testimonial">
                  <span className="quote-mark" aria-hidden="true">“</span>
                  <p>Bookings used to come through WhatsApp at midnight. Now they fill the slot themselves — the site looks beautiful and customers trust it right away.</p>
                  <h3>Priya M.</h3>
                  <p>Crumb and Confetti, Mumbai</p>
                </GlassCard>
              </div>
            </section>

            <Actions />
          </>
        )}
      </div>
    </PageFrame>
  );
}
