# Developer handoff

One page for a developer taking over this repo. State as of **2 Dec 2026**.

Repo: https://github.com/nazmulhasanovx/BINGI-PUBLIC-PLATFROM · work from the **`develop`** branch.

## 1 · What is in here

```
Visitor ──▶ website/  (static React site, prerendered)
                │  reads the published snapshot at build time
                ▼
            api/      (Laravel 12 — content, publish, leads, visitors, SEO, media, users)
                ▲
                │  Bearer token, role-gated
Team ─────▶ admin/    (React panel — edit content, publish, see leads)
```

| Part | Folder | Local URL | Production host (planned in the docs) |
|---|---|---|---|
| Frontend | [`website/`](website/) | http://localhost:5173 | `technology.bingi.com.bd` |
| Admin | [`admin/`](admin/) | http://localhost:5174 | `admin.technology.bingi.com.bd` |
| Backend | [`api/`](api/) | http://localhost:8000 | `api.technology.bingi.com.bd` |

`packages/content/` defines every content type once; the API validates with it, the admin renders its forms from it, the website reads the result. Full picture: [docs/05-admin/ARCHITECTURE.md](docs/05-admin/ARCHITECTURE.md).

## 2 · Run it

```bash
git clone https://github.com/nazmulhasanovx/BINGI-PUBLIC-PLATFROM.git
cd BINGI-PUBLIC-PLATFROM && git checkout develop
./dev.sh        # PHP 8.3+, Composer, Node 22+ — installs, migrates, seeds, starts all three
```
Local login: `owner@bingi.local` / `bingi-local-1234` (local only; SQLite file, no MySQL needed).

Each part on its own: [website/README.md](website/README.md) · [admin/README.md](admin/README.md) · [api/README.md](api/README.md).

## 3 · Checks before a PR

| Touched | Run |
|---|---|
| `api/` | `cd api && composer test` (Pest, 61 tests) |
| `admin/` | `cd admin && npm run build && npm test` |
| `website/` or `packages/content/` | `cd website && npm run build` |

CI runs the same three jobs on every push and PR. Branch names and PR rules: [CONTRIBUTING.md](CONTRIBUTING.md).

## 4 · Branches right now

| Branch | State |
|---|---|
| `develop` | Latest work. Everything below is in it. |
| `main` | Older (25 Nov). Differs from `develop` in 130+ files — release merge `develop` → `main` not done yet. |
| `admin/*`, `site/*`, `fix/*` | Old step branches. They look merged into `develop`; confirm before deleting any. |

In `develop` and not in `main` (among others): legal pages editable in the admin (`legal_page`, module M24), rewritten Privacy text, support number 01313-673665, roles and permissions, customer stories, pricing dashboards.

## 5 · To confirm with the owner before you deploy

These could not be verified from the repo — ask, do not assume:

1. **Where things actually run.** [docs/05-admin/DEPLOY.md](docs/05-admin/DEPLOY.md) still says "not deployed" and names `admin.technology.bingi.com.bd`, but an admin is in use at `tadmin.bingi.com.bd`. Get the real hosts, server access and `.env` values from whoever set it up, then correct DEPLOY.md.
2. **How the public site is deployed.** `.github/workflows/site-build.yml` builds from `main` and uploads an artifact; both deploy blocks are still commented out.
3. **Published content vs code.** The site shows the admin's published value first; `website/src/data/*.ts` is only the fallback. After deploying, values such as the phone number and legal pages must also be right in the admin (Site settings, Legal pages). An existing database has no `legal_page` entries until they are seeded or entered.

## 6 · Open work

| # | Item | Where |
|---|---|---|
| 1 | Release: merge `develop` → `main`, deploy API + admin + site | DEPLOY.md "Order for go-live" |
| 2 | Legal text is written but not lawyer-reviewed; no privacy contact email yet | `website/src/data/legal.ts` / admin → Legal pages |
| 3 | Lead webhook to NEC TEAM (`LEAD_WEBHOOK_URL`) is empty | `api/.env` |
| 4 | Real screenshots / GIFs for the remaining media slots; logo as SVG | `website/src/data/media.ts`, `website/public/` |
| 5 | Product decisions still open (trial, app store status, plan scope) | [docs/01-plan](docs/01-plan/README.md#open-decisions) |
| 6 | `docs/03-technology` "what is left" list and DEPLOY.md status are out of date | docs |

## 7 · Rules that do not change

- Never mark a module "Live" without who verified it and when — the API rejects it.
- Every UI string has Bangla and English.
- Content shape changes go in `packages/content/gen-types.py` only, then regenerate.
- No secrets in git. `.env.example` → `.env`.
- This repository is **public** — treat everything committed as visible to anyone.
- Support number shown on the site: **01313-673665**.
