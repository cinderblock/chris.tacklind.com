import { Picture } from "~/components/Picture";
import socialCard from "~/images/social-card.png?picture";
import { SITE, pageMeta } from "~/site";
import type { Route } from "./+types/home";

export const meta: Route.MetaFunction = () =>
  pageMeta({ title: SITE.name, description: SITE.description, path: "/" });

export default function Home() {
  return (
    <main className="container">
      <section className="hero">
        <h1>Hello, World</h1>
        <p className="subtitle">
          Edit <code>app/routes/home.tsx</code> to get started.
        </p>
        <figure className="social-card">
          <Picture
            src={socialCard}
            alt={`The card shown when a link to ${SITE.name} is shared`}
            sizes="(min-width: 800px) 736px, calc(100vw - 4rem)"
            priority
          />
          <figcaption>
            The social card, from <code>assets/og.svg</code>
          </figcaption>
        </figure>
      </section>
    </main>
  );
}
