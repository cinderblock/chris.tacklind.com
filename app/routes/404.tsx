import { Link } from "react-router";
import { SITE } from "~/site";
import type { Route } from "./+types/404";

export const meta: Route.MetaFunction = () => [
  { title: `Page not found · ${SITE.name}` },
  { name: "description", content: "There's no page at this address." },
  { name: "robots", content: "noindex" },
];

export default function NotFound() {
  return (
    <div className="frame">
      <main className="page lost">
        <p className="mono eyebrow">Sheet not found</p>
        <h1>404</h1>
        <p>There's no page at this address.</p>
        <p>
          <Link to="/">Go back home</Link>
        </p>
      </main>
    </div>
  );
}
