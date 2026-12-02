# BinGi Public Platform

Public website, admin panel and API for **BinGi Hotel Management Technology** — `technology.bingi.com.bd`.

**New developer? Read [DEVELOPER.md](DEVELOPER.md) first** — it says what each part is, how to run it, what is live and what is left.

## The three parts

| Part | Folder | Stack | Start here |
|---|---|---|---|
| **Frontend** (public site) | [`website/`](website/) | React 19, Vite, TypeScript, Tailwind v4 | [website/README.md](website/README.md) |
| **Admin** (content panel) | [`admin/`](admin/) | React 19, Vite, TypeScript, Tailwind v4 | [admin/README.md](admin/README.md) |
| **Backend** (API) | [`api/`](api/) | Laravel 12, Sanctum, Pest · SQLite locally, MySQL in production | [api/README.md](api/README.md) |

Shared and supporting folders:

| Folder | What |
|---|---|
| [`packages/content/`](packages/content/) | The one place content shape is defined (types, seed). Read by all three parts. |
| [`docs/`](docs/) | Plan, UI/UX, technology, QA log, admin + backend docs, decisions (ADR) |
| [`theme-demos/`](theme-demos/) | Live demos of the hotel website themes |
| [`motion/`](motion/) | Remotion sources of the short videos used on the site |
| [`.github/workflows/`](.github/workflows/) | `ci.yml` (tests on every push/PR) · `site-build.yml` (rebuild the site after Publish) |

## Run everything (site + admin + API)

```bash
git checkout develop
./dev.sh          # needs PHP 8.3+, Composer, Node 22+  (Mac: brew install php composer node)
```
Admin http://localhost:5174 (owner@bingi.local / bingi-local-1234) · Site http://localhost:5173 · API http://localhost:8000

## Where to read more

| Question | Doc |
|---|---|
| What is live, what is left, who decides what | [DEVELOPER.md](DEVELOPER.md) |
| Branches, PR rules, checks before a PR | [CONTRIBUTING.md](CONTRIBUTING.md) |
| Server setup, step by step (Bangla) | [SETUP.md](SETUP.md) |
| How admin, API, snapshot and site fit together | [docs/05-admin/ARCHITECTURE.md](docs/05-admin/ARCHITECTURE.md) |
| Every endpoint | [docs/05-admin/API.md](docs/05-admin/API.md) |
| Every content type and where the site uses it | [docs/05-admin/CONTENT_TYPES.md](docs/05-admin/CONTENT_TYPES.md) |
| Deploy and env vars | [docs/05-admin/DEPLOY.md](docs/05-admin/DEPLOY.md) |
| Design system, motion, accessibility | [docs/02-ui-ux/README.md](docs/02-ui-ux/README.md) |
| Why things are the way they are | [docs/adr/](docs/adr/) |

## Edit content without touching code

Use the admin panel. The files in `website/src/data/` are only the fallback the site builds from when nothing is published for that key — see [website/README.md](website/README.md#content).
