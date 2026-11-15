// Projects from TWILL Technology, with the long story on twilltech.com.
//
// Source: the TWILL site's app/content/projects.ts (TWILL-Tech/website),
// rephrased only to drop the company's "our". Chris still has to confirm
// which of these belong on his page and what his role was (see REVIEW).
// Clients are named only where a patent from the work names Chris or Cameron.

export type Work = {
  name: string;
  /** Field, and the client where it may be named. */
  field: string;
  line: string;
  /** Path of its page on twilltech.com, if it has one. */
  twill?: string;
  /** Related patent in ./inventions.ts. */
  patent?: string;
};

export const WORK: Work[] = [
  {
    name: "The TWILL",
    field: "Personal mobility",
    line: "A two-wheeled, all-electric car that leans like a motorcycle, and the namesake of TWILL Technology.",
    twill: "/twill",
    patent: "US11155302B1",
  },
  {
    name: "Last Mile Robotics",
    field: "Robotics · Autonomous delivery",
    line: "Delivery robots that ride the edge of the road like bicycle messengers, balancing on two wheels in a line.",
    twill: "/lastmile",
    patent: "US20180024558A1",
  },
  {
    name: "8B Medical",
    field: "Medical devices · Respiratory",
    line: "Ventilation that began as an answer to the pandemic ventilator shortage, now a family of smart respiratory devices.",
    twill: "/8b",
    patent: "US20220160991A1",
  },
  {
    name: "CAN Go smart cane",
    field: "Connected health · CAN Mobilities",
    line: "The first smart, connected walking cane, with fall detection, brought to market with AT&T.",
    twill: "/can",
    patent: "US10609992B2",
  },
  {
    name: "Stickerbox",
    field: "Consumer hardware · Hapiko",
    line: "Say it, print it, stick it: a voice-to-sticker toy named one of TIME's Best Inventions of 2026.",
    twill: "/hapiko",
  },
  {
    name: "Surgical assist arm",
    field: "Surgical tools · Zimmer Biomet",
    line: "A series of concepts leading to Zimmer Biomet's WalterLorenz® Surgical Assist Arm.",
    patent: "US11179222B2",
  },
  {
    name: "In-home breast cancer scan",
    field: "Diagnostics · iSono Health",
    line: "Ten generations of hardware for an at-home ultrasound breast scanner, from mechanical design through injection molding.",
    patent: "EP3432804B1",
  },
  {
    name: "Robotic cytologist",
    field: "Diagnostics",
    line: "Foundational concepts for an automated cytology robot, and building its technical team.",
  },
];

/** Shown on the draft only: what Chris needs to confirm here. */
export const REVIEW =
  "Chris: which of these belong on your page, in what order, and what was your role on each? These lines are TWILL's descriptions, not yours yet.";
