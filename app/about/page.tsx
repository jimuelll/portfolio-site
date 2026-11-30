import type { Metadata } from "next";
import Link from "next/link";
import { AboutNav } from "../components/about-nav";
import { AboutPhoto } from "../components/about-photo";
import { Constellation } from "../components/constellation";
import { PageShell } from "../components/page-shell";
import { RailFoot } from "../components/rail-foot";
import { pageMetadata, siteOrigin } from "../lib/seo";
import { awards, coreStack, education, projects, toolkit, workflow } from "../lib/portfolio";

export const metadata: Metadata = pageMetadata({
  title: "About | Jimuel Jean Untalan",
  description: "About Jimuel Jean Untalan, an AI full-stack software engineer and Computer Science student in Quezon, Philippines: education, skills, projects, and GitHub activity.",
  path: "/about",
});

const [degree] = education;
const launched = projects.filter((p) => p.status === "launched");
// The toolkit drawn as the stack it is: the app's own layers, top to bottom, with what runs alongside them beside.
const LAYERS = ["frontend", "backend", "data"];
const groups = toolkit.map((t) => ({ name: t.name, items: t.items.split(", ") }));
const layers = groups.filter((g) => LAYERS.includes(g.name));
const beside = groups.filter((g) => !LAYERS.includes(g.name));
// Placeholders stay out of sight: the section and its link turn up with the first real entry.
const realAwards = awards.filter((a) => !a.placeholder);

const SECTIONS = [
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  ...(realAwards.length > 0 ? [{ id: "awards", label: "Awards" }] : []),
  { id: "activity", label: "Activity" },
  { id: "about-me", label: "About Me" },];
const ACTIVITY_WEEKS = 36;
// Tells answer engines this page is about the Person defined in the layout's schema.
const profilePage = { "@context": "https://schema.org", "@type": "ProfilePage", mainEntity: { "@id": `${siteOrigin ?? ""}/#person` } };

/**
 * A dossier: who, how to reach, and the CV stay pinned on the left while the record reads
 * down one column on the right, ending with the person behind it.
 */
export default function AboutPage() {
  return (
    <PageShell wide centered>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePage) }} />
      <div className="dossier plated">
        <aside className="dossier-id">
          <AboutPhoto />
          <h1>Jimuel Jean<br />Untalan</h1>
          <p className="role-line"><span className="status-dot" aria-hidden="true" />AI full-stack software engineer</p>
          <AboutNav sections={SECTIONS} />
          <RailFoot />
        </aside>

        <div className="dossier-body">
          <section className="about-section" id="education">
            <div className="section-head"><h2>Education</h2></div>
            <ol className="timeline">
              <li>
                <div className="timeline-head">
                  <p className="timeline-title">{degree.title}</p>
                  <p className="faint">{degree.date}</p>
                </div>
                <p className="muted">{degree.place}</p>
              </li>
            </ol>
          </section>

          <section className="about-section" id="skills">
            <div className="section-head"><h2>Skills</h2></div>
            <div className="stack">
              {[layers, beside].map((col, i) => (
                <div className="stack-col" key={i}>
                  {col.map((g) => (
                    <div className="stack-layer" key={g.name}>
                      <p className="label" id={`skills-${g.name.replace(/\W+/g, "-")}`}>{g.name}</p>
                      <ul className="stack-items" aria-labelledby={`skills-${g.name.replace(/\W+/g, "-")}`}>
                        {g.items.map((item) => <li key={item}>{coreStack.includes(item) ? <strong>{item}</strong> : item}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <p className="skill-workflow">
              <span className="label">builds with</span>
              {workflow.join(" · ")}
            </p>
          </section>

          <section className="about-section" id="projects">
            <div className="section-head">
              <h2>Projects</h2>
              <p>{launched.length} launched</p>
            </div>
            <ul className="project-lines">
              {launched.map((p) => (
                <li key={p.slug}>
                  <Link href={`/projects#${p.slug}`}>
                    <span className="project-line-name">{p.name}</span>
                    <span className="arrow" aria-hidden="true">→</span>
                    <span className="muted">{p.short}</span>
                    <span className="project-line-stack">{p.stack.slice(0, 4).join(" · ")}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link className="ink-link more" href="/projects">see all projects in detail →</Link>
          </section>

          {realAwards.length > 0 && (
            <section className="about-section" id="awards">
              <div className="section-head"><h2>Hackathons &amp; Awards</h2></div>
              <ul className="awards">
                {realAwards.map((a) => (
                  <li key={`${a.title}-${a.event}`}>
                    <span>{a.title}</span>
                    <span className="muted">{a.event} · {a.date}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="about-section" id="activity">
            <div className="section-head">
              <h2>Activity</h2>
              <p>last {ACTIVITY_WEEKS} weeks</p>
            </div>
            <Constellation weeks={ACTIVITY_WEEKS} />
          </section>

          <section className="about-section" id="about-me">
            <div className="section-head"><h2>About Me</h2></div>
            <p className="about-pitch">
              Ever since I was a kid, I&apos;ve been deeply fond of computers, so the career path was pretty clear, I wanna be an AI full-stack software engineer. Also fond of design, so I try to make my work visually appealing but functional. I&apos;m a Computer Science student at Manuel S. Enverga University Foundation in Quezon, Philippines, and I&apos;m looking to gain experience and contribute to real-world projects.
            </p>
            <div className="about-eggs">
              <p>oh yea one more thing, if u&apos;ve read this far, site has cool easter eggs so try to uncover &apos;em all</p>
              <p className="about-hint">hint: occasionally, objects pass by so be on the lookout</p>
            </div>
            <dl className="toolkit-groups">
              <dt className="label">PS</dt>
              <dd>huge fan of efficiency (agentic coding lol).</dd>
              <dt className="label">Off-hours</dt>
              <dd>games, anime, and Pokémon Showdown (hmu :p)</dd>
            </dl>
          </section>
        </div>
      </div>
    </PageShell>
  );
}
