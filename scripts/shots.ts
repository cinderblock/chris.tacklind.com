// Screenshots of the page for review, in light and dark, desktop and phone.
// Usage: bun scripts/shots.ts <base-url> <out-dir>
// Runs headless, so nothing opens on screen.

import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

// Needs a server already running (bun run dev, or bun run preview).
const [base = "http://localhost:5173", out = "screenshots"] =
  process.argv.slice(2);
mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
try {
  for (const scheme of ["light", "dark"] as const) {
    for (const [name, viewport] of [
      ["desktop", { width: 1440, height: 900 }],
      ["phone", { width: 390, height: 844 }],
    ] as const) {
      const page = await browser.newPage({ viewport, colorScheme: scheme });
      await page.goto(base, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({
        path: join(out, `${name}-${scheme}.png`),
        fullPage: true,
      });
      if (name === "desktop") {
        await page
          .getByRole("button", { name: /Thermal ink jet printer/ })
          .first()
          .click();
        await page.waitForTimeout(200);
        await page.screenshot({
          path: join(out, `${name}-${scheme}-dialog.png`),
        });
      }
      await page.close();
      console.log(`${name}-${scheme}`);
    }
  }
} finally {
  await browser.close();
}
