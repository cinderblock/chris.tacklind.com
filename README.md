# chris.tacklind.com

Chris Tacklind's personal page: his patents with their drawings, selected
projects, and his own words. A sibling of
[cameron.tacklind.com](https://cameron.tacklind.com) and
[blake.tacklind.com](https://blake.tacklind.com).

The look is a drafting room: ink on vellum in light mode, a blueprint in dark
mode, set in Source Serif 4 with IBM Plex Mono for the lettering.

## Stack

- **React 19** + **React Router 8**, every page prerendered to static HTML
- **Vite 8**, **TypeScript 7**, **Bun**
- **Playwright** end-to-end tests, **oxfmt** + **lefthook** formatting
- **Cloudflare Workers** static assets, built and deployed by Workers Builds

Started from [cinderblock/ssg-base](https://github.com/cinderblock/ssg-base)
(kept as the `ssg-base` git remote, so template fixes can be merged in).

## Develop

```sh
bun install
bun run dev          # http://localhost:5173 (append ?light or ?dark to force a theme)
bun run typecheck
bun run test         # Playwright: chromium, firefox, webkit (own dev server on :5296),
                     # and "hosting": statuses and headers from wrangler dev on :5297
bun run build        # → build/client/, then checks the 404 page and images
bun run preview      # serve the build with wrangler on :5297 (real 404s, _headers)
bun run shots        # with dev running: headless screenshots, light/dark × desktop/phone → screenshots/
bun run icons        # re-render favicon PNGs and og.png after editing their SVGs
```

## Where to edit

| What                                  | File                                  |
| ------------------------------------- | ------------------------------------- |
| Chris's tagline, About and Stories    | `app/content/words.ts`                |
| Patents (titles, abstracts, drawings) | `app/content/inventions.ts`           |
| Projects table                        | `app/content/work.ts`                 |
| Name, URL, email, draft flag          | `app/site.ts`                         |
| The page                              | `app/routes/home.tsx`                 |
| Patent grid and dialog                | `app/components/Inventions.tsx`       |
| Colors, type, layout                  | `app/styles/global.css`               |
| Icon / social card                    | `public/favicon.svg`, `assets/og.svg` |

### Draft mode

`SITE.draft` in `app/site.ts` is `true` until Chris signs off. While it is:

- every place waiting on Chris's own words shows a red (blueprint: yellow)
  **revision cloud** saying what goes there;
- the page carries `noindex` (a `<meta name="robots">` and the
  `X-Robots-Tag` in `public/_headers`).

To publish: fill in `app/content/words.ts`, set `draft: false`, and delete the
rule in `public/_headers`. Sections Chris hasn't written are then left out
rather than shown empty.

### Patents

`app/content/inventions.ts` came from the TWILL site's list
([TWILL-Tech/website](https://github.com/TWILL-Tech/website)), filtered to the
filings whose inventor list includes Chris, with full titles and abstracts from
Google Patents. The drawings in `public/inventions/` are alpha-mask PNGs, so
they take the theme's ink color. To add a patent, add an entry and its
drawing (same format; copy from the TWILL repo's `public/inventions/`).

### Images

The patent drawings are CSS masks (`--img` in `Inventions.tsx`), not `<img>`s,
so they're served from `public/` as they are. Any photo or screenshot shown
with an `<img>` goes in `app/` and through `<Picture>` with a `?picture`
import, which builds AVIF, WebP, and a fallback at several widths:

```tsx
import { Picture } from "~/components/Picture";
import photo from "~/images/photo.jpg?picture";

<Picture src={photo} alt="Chris at the bench" />;
```

`bun run build` fails on an `<img>` without `width` and `height`, or a raster
`<img>` that skipped the optimiser. See
[ssg-base's README](https://github.com/cinderblock/ssg-base#images) for the
details.

Files are LF on disk, even on Windows: oxfmt enforces LF, and
`.gitattributes` checks files out that way.

## Deploy

Cloudflare **Workers Builds** builds every push: `master` becomes the
production version, other branches get preview URLs. `wrangler.jsonc` serves
`build/client` as static assets with `404-page` not-found handling and no
trailing slashes; `public/_headers` adds security headers and the draft
`noindex` (and deliberately no `immutable` cache for `/assets/`: it would
also pin the 404 for an asset requested just after a deploy). The GitHub Actions workflow only
checks the code (format, types, tests, build) and deploys nothing.

Workers Builds settings:

| Setting           | Value                 |
| ----------------- | --------------------- |
| Build command     | `bun run build`       |
| Deploy command    | `npx wrangler deploy` |
| Root directory    | `/`                   |
| Production branch | `master`              |

DNS and the worker itself are managed in the
[ops repo](https://github.com/cinderblock/ops)
(`cloudflare/config/isozilla/tacklind.yaml`).
