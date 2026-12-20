# REALM — Reasoning Engines and Learning Machines

Website for REALM, an artificial intelligence research group in the Department of Computer Science and Information Systems at BITS Pilani.

Single-page site built with Vite, React 19, TypeScript, and Tailwind CSS v4, in a plain, classic university-lab style (system fonts, light theme only).

## Development

Requires Node.js 22.12 or newer.

```bash
npm ci
npm run dev        # local dev server
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build
```

## Editing content

All site content lives in [`src/data/realmData.ts`](src/data/realmData.ts): lab metadata and navigation, research pillars, publications (with BibTeX), projects, people, and news. Every section reads from it, so most updates are data-only.

- **Team photos** go in `public/images/team/`. Set a person's `photoPath` to `images/team/<file>` and `isPlaceholderPhoto: false`. A `null` path (or a missing file) renders an initials avatar.
- **Publications** appear in the browser automatically. Venue and year filter checkboxes are derived from the data; `pdfUrl`, `pageUrl`, and `codeUrl` render as [PDF] / [Paper] / [Code] links when set.
- Project summaries that still read "Draft placeholder" are hidden on the page until replaced.

## Project structure

```
src/
  App.tsx                    page composition
  data/realmData.ts          all lab content
  components/sections/       page sections (hero, pillars, projects, publications, team, news, join/contact)
  components/ui/             Base UI–backed primitives (button, badge, dialog, input, avatar)
  lib/                       helpers (asset paths, venue labels, clipboard hook, cn)
  styles/globals.css         Tailwind theme tokens
public/                      static files (favicon, team photos)
```

## Deployment

The build uses a relative asset base (`./`), so `dist/` works unchanged at a domain root (e.g. `realm-bits.github.io`, Vercel) or under a sub-path (`user.github.io/repo/`). Set `BASE_PATH=/some/path/` at build time if absolute URLs are needed.

- **GitHub Pages:** `.github/workflows/deploy.yml` builds every push and pull request. To publish, run the workflow manually from the Actions tab with **deploy** checked (Pages source must be set to "GitHub Actions").
- **Vercel:** import the repository; the defaults (`npm run build`, output `dist`) work as-is.
