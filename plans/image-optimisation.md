# ssg-base: build-time image optimisation

## Goal

Give every site built from ssg-base what Astro's `astro:assets` gives a site:

- Images imported from source become AVIF and WebP (plus a fallback) at several
  widths, with content-hashed file names, at build time.
- A `<Picture>` component renders `<picture>` with `srcset`/`sizes`, explicit
  `width`/`height`, `loading="lazy"`/`decoding="async"` by default, and an
  opt-in eager/`fetchpriority="high"` for hero images.
- Type-safe imports.
- `scripts/check-build.ts` fails the build on an un-optimised raster image or an
  `<img>` without width/height.

Requested 2026-12-09 by the sharedcopper.com migration thread (its screenshots
rely on this). Don't touch the sharedcopper.com repo.

## Environment

- Worktree `C:\Users\camer\.t3\worktrees\ssg-base\feat-image-optimisation-7af3fbe69faf7e4b`,
  branch `feat/image-optimisation`, based on local `master` (`07829af`, one
  commit ahead of origin). Bun 1.4.4.
- Checks: `bun run build`, `bun run typecheck`, `bun run fmt:check`,
  `bun run test` (Playwright against the dev server).

## Decisions

- **`vite-imagetools` 12.0.2** (peer `vite >=8`, released 2026-11, on sharp
  0.35). It is the standard Vite image pipeline: the one SvelteKit's
  `@sveltejs/enhanced-img` and most Vite frameworks build on, actively
  maintained, and its `as=picture` output is exactly the `<picture>` data a
  component needs. Rejected: `vite-plugin-image-optimizer` (only recompresses
  files in place: no widths, no format variants, no metadata for width/height);
  `@unpic/react` (a component for image CDNs, not a build step).
- One preset query, `?picture`, set in `vite.config.ts` through
  `defaultDirectives`: widths 640/960/1280/1920/2560 (clamped to the source,
  never upscaled), AVIF + WebP + a fallback (PNG for PNG sources, JPEG
  otherwise). Per-import directives (`&w=...`) override it. Plain imports keep
  Vite's normal behaviour.
- Types: the `Picture` type from `vite-imagetools`, declared for `*?picture`
  and `*&picture` imports in `app/images.d.ts`.
- `<Picture>` defaults: `sizes` = `(min-width: Wpx) Wpx, 100vw` (W = intrinsic
  width), lazy + async. `priority` switches to eager, `fetchpriority="high"`,
  `decoding="sync"` (as Astro's `priority`).
- `check-build.ts` parses every built page with Bun's built-in `HTMLRewriter`
  (no new parser dependency).
- Example: the home page shows the social card (a 2× render of `assets/og.svg`,
  written by `bun run icons`) through `<Picture>`, so the template exercises
  the pipeline and the test has something to test.

## Plan / steps

1. [x] Plugin + `?picture` preset (`vite.config.ts`) + types (`app/images.d.ts`).
2. [x] `<Picture>` (`app/components/Picture.tsx`), global `img` CSS, home page
       example (`app/images/social-card.png`, from `bun run icons`).
3. [x] `check-build.ts` image checks (verified against a page of six bad
       cases: public raster, missing width/height, raster data: URL, missing
       asset, picture without AVIF, raster srcset on a plain img).
4. [x] Playwright test `tests/picture.spec.ts` (component rendered with
       `renderToStaticMarkup` + `page.setContent`, and the home page on the dev
       server). 36/36 pass in Chromium, Firefox, and WebKit.
5. [x] README "Images" section.
6. [x] Checks pass (fmt:check, typecheck, build, test); committed.
7. [ ] **Current:** ask before pushing.

## Findings / gotchas

- vite-imagetools clamps widths to the source (never upscales) and dedupes, so
  a 1000 px image gets 640, 960, 1000.
- The `picture` output emits a `<source>` for the fallback format too (when it
  has 2+ widths); the `<img src>` is the largest fallback.
- React renders `srcSet`/`fetchPriority` as `srcSet=`/`fetchPriority=` in the
  prerendered HTML (attribute names are case-insensitive, so it's valid).
  React doesn't add an image preload for an `<img>` inside `<picture>`.
- Playwright's WebKit on Windows has no AVIF decoder and picks WebP (real
  Safari decodes AVIF), so the home page test accepts AVIF or WebP, never the
  fallback.
- A fresh worktree on Windows (`core.autocrlf=true`) checks out CRLF, and
  `bun run fmt:check` then fails on every file before any change. Fixed with
  `.gitattributes` `* text=auto eol=lf` (separate commit).
- `check-build.ts` uses Bun's `HTMLRewriter`; `/// <reference types="bun" />`
  plus `@types/bun` types it.
- Cold build with AVIF for one 2400×1260 image: ~9 s total; the cache in
  `node_modules/.cache/imagetools` makes rebuilds skip encoding.

## Not done (out of scope, for the requester)

- The dev server and Playwright use port 5173 (the template's existing
  setting), which the user's global rules say dev servers shouldn't use.
- CSS `background-image: url(...)` rasters aren't checked; only `<img>` and
  `<source>`.

## Open questions

1. Push `feat/image-optimisation` (with master's unpushed commit under it)?
   Recommendation: yes, as a PR to master. ssg-base is public, so CI is free.
