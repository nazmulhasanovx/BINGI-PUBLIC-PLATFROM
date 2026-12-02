# website/ — BinGi public site (React)

The site visitors see at `technology.bingi.com.bd`. Static output, prerendered per route, Bangla + English.
Stack and build details: [../docs/03-technology/README.md](../docs/03-technology/README.md) · design: [../docs/02-ui-ux/README.md](../docs/02-ui-ux/README.md)

```bash
npm install
npm run dev            # http://localhost:5173
npm run build          # fetch content → type check → build → prerender → dist/ (clean URLs)
npm run build:preview  # one self-contained HTML → dist-preview/index.html (for review links)
npm run lint           # oxlint
npm run content:seed   # rebuild packages/content/seed/ from src/data/*.ts
```

| Env (build time) | What |
|---|---|
| `CONTENT_API` | API base URL. The build reads the published snapshot from it. Unset = build from the code values. |
| `CONTENT_OPTIONAL=1` | With `CONTENT_API` set and the API down, build from code values instead of failing. |
| `VITE_API_URL` | API base URL the browser calls (demo form → leads, visitor events). |

| Folder / file | What |
|---|---|
| `src/App.tsx`, `src/routes.ts` | Routes, lazy page loaders, prefetch |
| `src/pages/<name>/` | One folder per page (home, products, pricing, help, docs, blog, legal, contact, …) |
| `src/components/layout/` | Header, footer, mobile menu, logo |
| `src/components/media/` | Device frames and the media slot renderer |
| `src/components/ui/` | Shared UI — use these before adding new ones |
| `src/data/` | Content fallbacks, each read through `pick('<key>', fallback)` |
| `src/data/content.ts` | `pick()` — published snapshot first, code value second |
| `src/data/seo.ts` | Routes to prerender, with title, description, canonical |
| `src/i18n/lang.tsx` | Language context; every string is `{ bn, en }` |
| `scripts/fetch-content.mjs` | Downloads the published snapshot before a build |
| `scripts/prerender.mjs` | Writes `dist/<route>/index.html`, `404.html`, sitemap, robots, redirects |
| `public/media/`, `public/brand/` | Images, videos, logo |

## Content

Content comes from the admin's published snapshot. A file in `src/data/` is used only when the snapshot has nothing for that key:

| What | Fallback file |
|---|---|
| Phone, WhatsApp, address, links | `src/data/site.ts` |
| Plans, per-room prices, offers | `src/data/pricing.ts` |
| Live / Coming Soon status of modules | `src/data/status.ts` |
| Media slots | `src/data/media.ts` |
| Help articles, What's new | `src/data/help.ts` |
| Docs pages | `src/data/docs.ts` |
| Privacy, Terms, Refund | `src/data/legal.ts` |

So a value changed here does **not** show on a deployed site if the admin has a published value for the same key — change it in the admin too.

Rules: never show a module as "Live" without a verified date (the API enforces it); every string has Bangla and English; add a content type in `../packages/content/` ([how](../packages/content/README.md)), not here.
