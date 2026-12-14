# Sentinel — SG Governance Intelligence Layer (prototype)

Conversational, AI-assisted governance front end that sits **on top of**
SGI, DataGO and the Data / Application Catalogs. Today every backend is
mocked; the controller layer is the seam where real connectors plug in.

Next.js 16 (App Router) · React 19 · Tailwind CSS v4 · shadcn/radix
primitives · lucide icons.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint       # design-system + MVC guardrails (must pass)
npx tsc --noEmit   # type-check
npm run build
```

## Read first

| Doc | What it covers |
|---|---|
| [`PROJECT_GUIDE.md`](PROJECT_GUIDE.md) | **Start here** — overview, folder map, where things live, step-by-step recipes |
| [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md) | Design-first workflow, tokens, type scale, surface rules, full component inventory |
| [`PRODUCT_CONTEXT.md`](PRODUCT_CONTEXT.md) | What each page is for, pilot scenario, MVC architecture (§5) |
| [`AGENTS.md`](AGENTS.md) | Next.js 16 caveats — check `node_modules/next/dist/docs/` |

## Architecture at a glance

```
page.tsx ──await──▶ controllers/*.ts ──▶ mocks/*.mock.ts  (→ real API later)
   │                       │
   │                 models/*.ts (serializable types)
   ▼
components/views/<feature>/*  ◀── composed from ── components/shared/* ◀── components/ui/*
```

- **Models** — plain types; icons are `IconName` strings.
- **Controllers** — `async` functions; replace the mock import with a
  connector call and nothing else changes.
- **Views** — presentational only; ESLint blocks them from importing
  controllers or mocks.

## Guardrails (`eslint.config.mjs`)

`npm run lint` fails on: inline `style`, raw Tailwind palette colours,
hex/arbitrary colours, arbitrary fonts, borders/shadows in feature code,
raw `<button>/<input>` outside primitives, views importing controllers or
mocks, and models importing React/lucide.
