// Chris's own words. Everything here is his to write: nobody else fills it
// in. While a field is empty, the page shows a "to be written" note there
// (only while SITE.draft is true; after that, the empty part is left out).

export type Story = {
  /** URL-safe id, used as the story's anchor. */
  id: string;
  title: string;
  /** The year (or span) the story is about, e.g. "1981" or "1990–1994". */
  when?: string;
  paragraphs: string[];
};

export const WORDS: {
  /** One line under the name. */
  tagline: string;
  /** The "About" section, one string per paragraph. */
  about: string[];
  stories: Story[];
} = {
  tagline: "",
  about: [],
  stories: [],
};

/** What each "to be written" note asks Chris for. */
export const PROMPTS = {
  tagline: "A line under your name: how you'd describe what you do.",
  about: [
    "A few paragraphs in your own voice. Some starting points:",
    "How you got into engineering, and what still draws you to it.",
    "The thread running from HP's inkjet printers through medical devices, tools and vehicles.",
    "How you like to work, and with whom.",
  ],
  stories: [
    "Stories behind the inventions, as long or short as you like. Some patents that might have one:",
    "The first thermal inkjet printer at HP (1981).",
    "The Steelcase keyboard support (1991).",
    "The balloon-catheter inflation device (1990).",
    "The TWILL, the two-wheeled car (2007).",
  ],
} as const;
