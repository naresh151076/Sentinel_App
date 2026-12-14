# Sentinel App — Project Guide (start here)

> Quick-start reference for any developer or coding agent picking up this
> repo. It tells you **what this is, where everything lives and how to make
> the common changes**. The rules themselves live in the docs below; this
> file points you to them.

| Doc | Read it for |
|---|---|
| `PROJECT_GUIDE.md` (this) | Orientation, folder map, recipes |
| `DESIGN_SYSTEM.md` | Binding UI rules: tokens, themes, type scale, layout, responsive tiers, conversation & voice, component inventory |
| `PRODUCT_CONTEXT.md` | What each page is for, pilot scenario, scope, MVC rules |
| `AGENTS.md` | Next.js 16 caveat: read `node_modules/next/dist/docs/` before framework code |
| `../CLAUDE.md` | Full SocGen engagement knowledge base (SGI, DataGO, catalogs, stakeholders) |

---

## 1. What it is

**Sentinel** is Société Générale's AI governance layer. It sits on top of SGI
(intake), DataGO (approval) and the Data / Application Catalogs (metadata),
and turns the 186-question data-usage form into a short conversation, by
text or voice, that ends in a decision you can trace.

This repo is a **clickable prototype** ("art of the possible") for Photon's
proposal. There is **no backend**: every payload is a mock behind an async
controller. That controller layer is where real connectors will plug in.

Principle shown in the UI: **AI recommends · rules evaluate · humans decide.**

## 2. Stack & commands

Next.js **16** App Router (Turbopack) · React 19 · Tailwind CSS **v4**
(CSS-first `@theme`) · shadcn/radix primitives + `cva` · lucide icons ·
next-themes · sonner.

```bash
npm install
npm run dev          # http://localhost:3000
npm run lint         # design-system + MVC guardrails — must pass
npx tsc --noEmit     # type-check — must pass
npm run build        # production build (don't run it while `next dev` is
                     # running in the same folder: it overwrites .next)
```

If the dev server serves stale styles: stop it, `rm -rf .next`, start it again.
**After adding or changing a design token** (`@theme` in `globals.css`),
restart the dev server — a running server keeps its theme from startup,
so new token utilities (e.g. `rounded-canvas`) silently don't appear.

## 3. Pages (current scope)

| Route | Page | Views | Controllers |
|---|---|---|---|
| `/` | Home: statement, composer (send or voice), pattern pills; Overview in the context panel | `views/ask-sentinel/*` | `governance`, `patterns` |
| `/requests/new` | New Request: adaptive conversation + live Request draft panel, voice mode | `views/new-request/*` | `new-request`, `interpreted-request` |
| `/requests` | My Requests: filter tabs, table (md+) / stacked rows (phones) | `views/my-requests/*` | `my-requests` |
| `/assessments` | Assessment: decision card first, tabs for approvals / policies / evidence / history | `views/assessments/*` | `assessment` |
| `/monitoring` | Control tower: KPIs, alerts, domains, pipeline | `views/monitoring/*` | `monitoring` |
| `/patterns` `/policies` `/reports` | Placeholders (out of scope) | `shared/placeholder-screen` | — |

Query params: `/requests/new?message=<text>` starts the conversation with that
message; `?voice=1` opens in voice mode.

## 4. Folder map

```
src/
  app/
    globals.css                ← ALL design tokens: colours (light + .dark), type scale,
                                 radius, breakpoints, containers, motion
    layout.tsx                 ← fonts, ThemeProvider, Toaster, viewport
    (workspace)/layout.tsx     ← fetches shell data → <WorkspaceShell>
    (workspace)/<route>/page.tsx  ← server component: await controllers → views
  components/
    ui/          primitives (Button, Card, Item, Badge, VoiceOrb, BrandMark…) — cva variants, no domain
    shared/      app composites used by 2+ features (Composer, ChatBubble, StreamingText, VoiceBar, SidePanel…)
    layout/      shell: Sidebar (pin/rail), SidebarDrawer, Topbar, Page/PageHeader, panel + trail contexts
    providers/   ThemeProvider
    views/<feature>/   presentational pieces for one page
  constants/
    design-tokens.ts  TS mirror of the CSS tokens, THEMES, BREAKPOINTS, STORAGE_KEYS
    copy.ts           every UI string (one block per screen: HOME_COPY, NEW_REQUEST_COPY, VOICE_COPY…)
    navigation.ts     sidebar groups, account menu, THEME_OPTIONS
    status.ts         the only domain-state → badge/dot/tile mapping
    routes.ts, patterns.ts, index.ts (barrel)
  controllers/   async getX(): Promise<Model>   ← swap mocks for real APIs HERE
  mocks/         *.mock.ts payloads (only controllers import them)
  models/        serializable types (no React; icons are IconName strings)
  lib/           cn, useBreakpoint, usePersistentFlag, useVoiceConversation, speech, navigation
public/          official SG artwork: logo_dark.svg / logo_white.svg, sg_mark.svg / sg_mark_white.svg
```

Data flow: **page.tsx → controller → mock (later API) → model → props → view.**
ESLint stops views from importing controllers or mocks, and models from importing React or lucide.

## 5. Recipes

### Add a page
1. Add the route to `constants/routes.ts` and a `NAV_ITEMS` entry in
   `constants/navigation.ts` (the sidebar and topbar title read it).
2. Model → `models/<x>.ts` (+ barrel). Mock → `mocks/<x>.mock.ts`.
   Controller → `controllers/<x>.controller.ts` (+ barrel).
3. `app/(workspace)/<route>/page.tsx`: `await Promise.all([...controllers])`,
   render `<Page>` + `<PageHeader title>` + your view. No logic.
4. Views in `components/views/<x>/`, built from the inventory
   (`DESIGN_SYSTEM.md` §5). Strings into `constants/copy.ts`.
5. Second-level route? Render `<TrailTitle title="…" />` for the breadcrumb.

### Add or change a component
Search `ui/` and `shared/` first → reuse → add a `cva` variant → create only
if missing (generic → `ui/`, used by 2+ features → `shared/`, otherwise
`views/<feature>/`). Add it to the inventory in `DESIGN_SYSTEM.md` §5 in the
same change.

### Add a design token
1. Add the variable to `:root` **and** `.dark` in `globals.css`, and expose
   it in `@theme inline` (`--color-<name>: var(--<name>)`) to get the
   `bg-<name>` / `text-<name>` classes.
2. Mirror it in `constants/design-tokens.ts` (`COLORS` + `DARK_COLORS`).
3. Document it in the table in `DESIGN_SYSTEM.md` §2.

### Add a theme
Add a `.<theme>` token block in `globals.css` overriding every colour token,
add its id to `THEMES` and an entry to `THEME_OPTIONS`. Components need no
change. See `DESIGN_SYSTEM.md` §2 *Themes*.

### Add an icon
Name in `models/icon.ts` (`IconName`) **and** the registry in
`components/ui/icon.tsx`. Data refers to icons by name only.

### Wire a real backend
Change the body of the controller (e.g. `fetch` a connector) and keep its
return type. Models, pages and views stay as they are.

### Replace the prototype voice engine
`lib/speech.ts` + `lib/use-voice-conversation.ts` wrap the browser's Web
Speech API. A streaming STT/TTS service replaces them behind the same hook
interface (`start stop toggleMute speak state interim`). No UI change.

## 6. Conventions (lint-enforced where marked ✱)

- ✱ No inline `style`, raw palette or hex colours, arbitrary fonts/sizes,
  borders/shadows in feature code, raw `<button>/<input>` in feature code.
- Two fonts: Montserrat (headings), Source Sans 3 (everything else).
  Sizes only from the Minor Third scale via `type-*` roles.
- Flat SG look: hierarchy by surface tone and space; red is sparing
  (action, alarm); black is the second accent. One curved shape system:
  pill controls, surface cards, tile nested items, canvas sheets.
- Mobile-first; verify at 390 / 820 / 1024 / 1440 / 1920 / 2560.
- Say it once: no subtitles, helper sentences or duplicate status text.
- SG logo and emblem appear **only** through `BrandMark`, unaltered.

## 7. Definition of done

`npm run lint` and `npx tsc --noEmit` pass · checked at every width in
light **and** dark · new components in the inventory · copy in
`constants/copy.ts` · docs updated if a rule or structure changed.
