import { useCallback, useEffect, useRef, useState } from "react";
import { INVENTIONS, type Invention } from "~/content/inventions";
import { byDecade, coInventors, formatNumber, isGranted } from "~/lib/patents";
import { SITE } from "~/site";

/** The drawing's own CSS variables: its aspect ratio and mask image. */
function drawingVars(invention: Invention): React.CSSProperties {
  return {
    "--aspect": `${invention.width} / ${invention.height}`,
    "--img": `url(${invention.image})`,
  } as React.CSSProperties;
}

/** Every patent, by decade, as a grid of drawing sheets. */
export function Inventions() {
  const ordered = [...INVENTIONS].sort((a, b) => a.year - b.year);
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      {byDecade(INVENTIONS).map(({ decade, items }) => (
        <section
          key={decade}
          className="decade"
          aria-labelledby={`decade-${decade}`}
        >
          <h3 id={`decade-${decade}`} className="decade-head">
            <span>{decade}s</span>
            <span className="decade-count">
              {items.length} {items.length === 1 ? "filing" : "filings"}
            </span>
          </h3>
          <ol className="sheets">
            {items.map((invention) => {
              const index = ordered.indexOf(invention);
              return (
                <li key={invention.id}>
                  <button
                    type="button"
                    className="sheet"
                    onClick={() => setOpen(index)}
                    aria-haspopup="dialog"
                  >
                    <span className="sheet-figure">
                      <span
                        className="ink"
                        style={drawingVars(invention)}
                        role="img"
                        aria-label={`Drawing from ${formatNumber(invention.id)}`}
                      />
                    </span>
                    <span className="sheet-block">
                      <span className="sheet-row mono">
                        <span>Fig. {index + 1}</span>
                        <span>{invention.year}</span>
                      </span>
                      <span className="sheet-title">
                        <span>{invention.title}</span>
                      </span>
                      <span className="sheet-row mono muted">
                        <span>{formatNumber(invention.id)}</span>
                        <span>
                          {isGranted(invention.id) ? "Patent" : "Appl."}
                        </span>
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
      <InventionDialog
        list={ordered}
        index={open}
        onChange={setOpen}
        onClose={() => setOpen(null)}
      />
    </>
  );
}

function InventionDialog({
  list,
  index,
  onChange,
  onClose,
}: {
  list: Invention[];
  index: number | null;
  onChange: (index: number) => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const invention = index === null ? null : list[index];

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (invention && !dialog.open) dialog.showModal();
    if (!invention && dialog.open) dialog.close();
  }, [invention]);

  const step = useCallback(
    (by: number) => {
      if (index === null) return;
      onChange((index + by + list.length) % list.length);
    },
    [index, list.length, onChange],
  );

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowLeft") step(-1);
    if (event.key === "ArrowRight") step(1);
  };

  const others = invention ? coInventors(invention) : [];

  return (
    <dialog
      ref={ref}
      className="patent"
      onClose={onClose}
      onKeyDown={onKeyDown}
      // A click on the backdrop lands on the dialog element itself.
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      aria-labelledby="patent-title"
    >
      {invention && (
        <article className="patent-inner">
          <div className="patent-figure">
            <span className="ink" style={drawingVars(invention)} />
          </div>
          <div className="patent-text">
            <p className="mono eyebrow">
              {isGranted(invention.id) ? "Patent" : "Application"}{" "}
              {formatNumber(invention.id)} · {invention.year}
            </p>
            <h3 id="patent-title">{invention.title}</h3>
            <p className="patent-abstract">{invention.summary}</p>
            <dl className="patent-facts">
              <div>
                <dt>Assignee</dt>
                <dd>{invention.assignee}</dd>
              </div>
              {others.length > 0 && (
                <div>
                  <dt>With</dt>
                  <dd>{others.join(", ")}</dd>
                </div>
              )}
            </dl>
            <p className="patent-links">
              <a href={invention.url} target="_blank" rel="noreferrer">
                Read it on Google Patents ↗
              </a>
              {invention.project && (
                <a
                  href={`${SITE.twill}/${invention.project}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  The project at TWILL ↗
                </a>
              )}
            </p>
          </div>
          <nav className="patent-nav" aria-label="Other patents">
            <button type="button" onClick={() => step(-1)}>
              ← Previous
            </button>
            <span className="mono muted">
              {(index ?? 0) + 1} / {list.length}
            </span>
            <button type="button" onClick={() => step(1)}>
              Next →
            </button>
          </nav>
          <button
            type="button"
            className="patent-close"
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>
        </article>
      )}
    </dialog>
  );
}
