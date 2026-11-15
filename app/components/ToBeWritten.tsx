import { SITE } from "~/site";

/**
 * Marks where Chris's own words go, styled as a drafting revision cloud.
 * Renders only while the site is a draft; afterwards it disappears.
 */
export function ToBeWritten({
  what,
  prompts,
}: {
  /** e.g. "About" */
  what: string;
  /** First line is the ask; the rest are suggestions. */
  prompts: readonly string[];
}) {
  if (!SITE.draft) return null;
  const [ask, ...ideas] = prompts;
  return (
    <aside className="tbw" aria-label={`${what}: to be written by Chris`}>
      <p className="tbw-label">
        <span className="tbw-delta" aria-hidden="true">
          △
        </span>
        To be written by Chris
      </p>
      <p>{ask}</p>
      {ideas.length > 0 && (
        <ul>
          {ideas.map((idea) => (
            <li key={idea}>{idea}</li>
          ))}
        </ul>
      )}
    </aside>
  );
}

/** A note for Chris on the draft only (something to confirm, not to write). */
export function DraftNote({ children }: { children: React.ReactNode }) {
  if (!SITE.draft) return null;
  return (
    <p className="tbw tbw-note">
      <span className="tbw-label">
        <span className="tbw-delta" aria-hidden="true">
          △
        </span>
        To confirm
      </span>{" "}
      {children}
    </p>
  );
}
