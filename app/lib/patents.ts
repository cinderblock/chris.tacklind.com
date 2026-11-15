import type { Invention } from "~/content/inventions";

/**
 * Granted patent or published application, from the kind code: B1/B2 are
 * granted everywhere; US numbers before 2001 (seven digits, kind "A") were
 * only published once granted; A1/A2 are applications.
 */
export function isGranted(id: string): boolean {
  if (/B\d$/.test(id)) return true;
  return /^US\d{7}A$/.test(id);
}

/** "US4490728A" → "US 4,490,728"; "US20050249636A1" → "US 2005/0249636". */
export function formatNumber(id: string): string {
  const m = /^([A-Z]{2})(\d+)([A-Z]\d?)$/.exec(id);
  if (!m) return id;
  const [, country, digits] = m;
  if (country === "US" && digits.length === 11) {
    return `US ${digits.slice(0, 4)}/${digits.slice(4)}`;
  }
  if (country === "US") {
    return `US ${Number(digits).toLocaleString("en-US")}`;
  }
  return `${country} ${digits}`;
}

/** Patents grouped by decade of their priority year, oldest first. */
export function byDecade(
  inventions: Invention[],
): { decade: number; items: Invention[] }[] {
  const groups = new Map<number, Invention[]>();
  for (const invention of [...inventions].sort((a, b) => a.year - b.year)) {
    const decade = Math.floor(invention.year / 10) * 10;
    groups.set(decade, [...(groups.get(decade) ?? []), invention]);
  }
  return [...groups].map(([decade, items]) => ({ decade, items }));
}

/** Other inventors, with Chris left out (he's on every one). */
export function coInventors(invention: Invention): string[] {
  return invention.inventors.filter(
    (name) => !/^Chris(topher)?\b.*\bTacklind$/.test(name),
  );
}
