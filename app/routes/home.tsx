import { Inventions } from "~/components/Inventions";
import { DraftNote, ToBeWritten } from "~/components/ToBeWritten";
import { INVENTIONS } from "~/content/inventions";
import { PROMPTS, WORDS } from "~/content/words";
import { REVIEW, WORK } from "~/content/work";
import { formatNumber, isGranted } from "~/lib/patents";
import { SITE, pageMeta } from "~/site";
import type { Route } from "./+types/home";

export const meta: Route.MetaFunction = () =>
  pageMeta({ title: SITE.name, description: SITE.description, path: "/" });

const years = INVENTIONS.map((i) => i.year);
const first = Math.min(...years);
const granted = INVENTIONS.filter((i) => isGranted(i.id)).length;

/** Section heading in the style of a drawing's numbered view. */
function Heading({
  n,
  id,
  children,
}: {
  n: number;
  id: string;
  children: string;
}) {
  return (
    <h2 id={id} className="section-head">
      <span className="section-n mono" aria-hidden="true">
        {String(n).padStart(2, "0")}
      </span>
      {children}
    </h2>
  );
}

export default function Home() {
  const showStories = WORDS.stories.length > 0 || SITE.draft;
  const showAbout = WORDS.about.length > 0 || SITE.draft;
  let n = 0;
  return (
    <div className="frame">
      <main className="page">
        <header className="hero">
          <p className="mono eyebrow">
            {INVENTIONS.length} patents &amp; applications · since {first}
          </p>
          <h1>Chris Tacklind</h1>
          {WORDS.tagline ? (
            <p className="tagline">{WORDS.tagline}</p>
          ) : (
            <ToBeWritten what="Tagline" prompts={[PROMPTS.tagline]} />
          )}
          <nav className="toc" aria-label="Sections">
            {showAbout && <a href="#about">About</a>}
            <a href="#inventions">Inventions</a>
            <a href="#work">Work</a>
            {showStories && <a href="#stories">Stories</a>}
            <a href="#contact">Contact</a>
          </nav>
          <table className="title-block mono" aria-label="Summary">
            <tbody>
              <tr>
                <th scope="row">Name</th>
                <td colSpan={3}>Chris Tacklind</td>
              </tr>
              <tr>
                <th scope="row">Patents</th>
                <td>{granted}</td>
                <th scope="row">Appl.</th>
                <td>{INVENTIONS.length - granted}</td>
              </tr>
              <tr>
                <th scope="row">First</th>
                <td>{first}</td>
                <th scope="row">Sheet</th>
                <td>1 of 1</td>
              </tr>
            </tbody>
          </table>
        </header>

        {showAbout && (
          <section aria-labelledby="about">
            <Heading n={++n} id="about">
              About
            </Heading>
            {WORDS.about.length > 0 ? (
              <div className="prose">
                {WORDS.about.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            ) : (
              <ToBeWritten what="About" prompts={PROMPTS.about} />
            )}
          </section>
        )}

        <section aria-labelledby="inventions">
          <Heading n={++n} id="inventions">
            Inventions
          </Heading>
          <p className="lede">
            Chris is named as an inventor on {INVENTIONS.length} patents and
            published applications, starting with Hewlett-Packard's thermal
            inkjet printer in {first}. Each sheet is a drawing from the filing
            itself; open one for its abstract.
          </p>
          <Inventions />
        </section>

        <section aria-labelledby="work">
          <Heading n={++n} id="work">
            Work
          </Heading>
          <p className="lede">
            Selected projects at{" "}
            <a href={SITE.twill} target="_blank" rel="noreferrer">
              TWILL Technology
            </a>
            .
          </p>
          <DraftNote>{REVIEW}</DraftNote>
          <table className="parts">
            <thead className="mono">
              <tr>
                <th scope="col">Item</th>
                <th scope="col">Project</th>
                <th scope="col">Description</th>
                <th scope="col">Ref.</th>
              </tr>
            </thead>
            <tbody>
              {WORK.map((work, i) => (
                <tr key={work.name}>
                  <td className="mono">{i + 1}</td>
                  <th scope="row">
                    {work.twill ? (
                      <a
                        href={`${SITE.twill}${work.twill}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {work.name}
                      </a>
                    ) : (
                      work.name
                    )}
                    <span className="parts-field">{work.field}</span>
                  </th>
                  <td>{work.line}</td>
                  <td className="mono">
                    {work.patent && (
                      <a
                        href={`https://patents.google.com/patent/${work.patent}/en`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {formatNumber(work.patent)}
                      </a>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {showStories && (
          <section aria-labelledby="stories">
            <Heading n={++n} id="stories">
              Stories
            </Heading>
            {WORDS.stories.length > 0 ? (
              WORDS.stories.map((story) => (
                <article key={story.id} id={story.id} className="story prose">
                  <h3>
                    {story.title}
                    {story.when && (
                      <span className="mono muted"> · {story.when}</span>
                    )}
                  </h3>
                  {story.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </article>
              ))
            ) : (
              <ToBeWritten what="Stories" prompts={PROMPTS.stories} />
            )}
          </section>
        )}

        <section aria-labelledby="contact">
          <Heading n={++n} id="contact">
            Contact
          </Heading>
          <p className="contact">
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </p>
        </section>
      </main>
      <footer className="foot mono">
        <span>© Chris Tacklind</span>
        <span>Drawings: from the patents themselves</span>
      </footer>
    </div>
  );
}
