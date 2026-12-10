// Renders the PNG icons and the social card from their SVG sources with
// Playwright's Chromium (so the card's text uses the site's own font).
// Run `bun run icons` after editing public/favicon.svg or assets/og.svg, and
// commit the PNGs it writes.

import { chromium } from "@playwright/test";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));

const outputs: {
  source: string;
  out: string;
  width: number;
  height: number;
  /** Pixels per SVG unit. */
  scale?: number;
  /** iOS rounds the corners itself and fills transparency with black. */
  square?: boolean;
}[] = [
  {
    source: "public/favicon.svg",
    out: "public/favicon-32.png",
    width: 32,
    height: 32,
  },
  {
    source: "public/favicon.svg",
    out: "public/apple-touch-icon.png",
    width: 180,
    height: 180,
    square: true,
  },
  { source: "assets/og.svg", out: "public/og.png", width: 1200, height: 630 },
  // The home page's example of an optimised image (<Picture>), at 2× so the
  // build has widths to choose from.
  {
    source: "assets/og.svg",
    out: "app/images/social-card.png",
    width: 1200,
    height: 630,
    scale: 2,
  },
];

const browser = await chromium.launch();
try {
  for (const { source, out, width, height, scale = 1, square } of outputs) {
    const page = await browser.newPage({
      viewport: { width, height },
      deviceScaleFactor: scale,
      colorScheme: "light",
    });
    await page.goto(pathToFileURL(join(root, source)).href);
    if (square) {
      await page.evaluate(() => {
        const style = document.createElementNS(
          "http://www.w3.org/2000/svg",
          "style",
        );
        style.textContent = "#bg { rx: 0; }";
        document.documentElement.append(style);
      });
    }
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({
      path: join(root, out),
      omitBackground: !square,
    });
    await page.close();
    console.log(`${out} (${width * scale}×${height * scale}) from ${source}`);
  }
} finally {
  await browser.close();
}
