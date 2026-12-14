# Sentinel App — Design System

> Binding design/UX rules for this codebase. Read alongside `AGENTS.md`
> (framework conventions) and `PRODUCT_CONTEXT.md` (what we're building).
> These rules override generic shadcn/Tailwind defaults, and most of them
> are **enforced by ESLint** (`npm run lint`) — a violation fails the build.

---

## 0. Design-first workflow (do this for EVERY UI change)

Before writing any UI code — new screen, tweak, or bug fix:

1. **Look in the inventory (§5)** for a component that already does the job.
   Search `src/components/ui/` and `src/components/shared/` first.
2. **Reuse it.** Compose existing primitives; pick a variant/prop rather
   than overriding styles with `className`.
3. **Extend if close.** If a primitive is *almost* right, add a `cva`
   variant to it (in `ui/`) — don't fork a look-alike in a view.
4. **Create only if missing.** New generic building block → `ui/`
   (shadcn `cva` pattern). New app-specific composite used by 2+ features
   → `shared/`. Single-feature piece → `views/<feature>/`.
   Add it to the inventory below in the same change.
5. **Styles come from tokens only.** Colours, type, radius and surfaces
   come from `src/app/globals.css`. Need a new value? Add a token there
   (and mirror it in `src/constants/design-tokens.ts`), then use it.
6. **Run `npm run lint`.** It must pass.

### Hard rules (lint-enforced ✱)

| Rule | Instead |
|---|---|
| ✱ No inline `style={…}` | Token classes / `cva` variants. Dynamic values go through a primitive (e.g. `Progress` uses native `<progress>`) |
| ✱ No raw palette classes (`bg-gray-100`, `text-red-600`, `bg-white`…) | `bg-surface`, `bg-muted`, `text-ink`, `text-muted-foreground`, `bg-primary`… |
| ✱ No hex/rgb/arbitrary colours (`bg-[#fff]`) | Add a token |
| ✱ No arbitrary fonts (`font-[…]`) | `font-heading` / default `font-sans` |
| ✱ No arbitrary font sizes (`text-[15px]`) | A `type-*` role, or a scale step `text-xs … text-4xl` (§2) |
| ✱ No borders / drop shadows / `ring-1` in feature code | Surface tone + spacing (§3) |
| ✱ No raw `<button>/<input>/<select>/<textarea>` in feature code | `Button`, `Input`, `Select`; clickable cards via `<Card asChild>` / `<Item asChild>` |
| ✱ Components never import `@/controllers` or `@/mocks` | Page/layout calls the controller and passes props |
| ✱ Models never import `react` / `lucide-react` | Use `IconName` strings, resolved by `<Icon name=… />` |
| Two font families only | Montserrat (headings) + Source Sans 3 (everything else) |
| ✱ One curved shape system | `rounded-pill` controls · `rounded-surface` cards · `rounded-tile` nested · `rounded-canvas` sheets (§2 Shape) |
| Mobile-first, every device | Base classes = phone; add behaviour with `sm: md: lg: xl:` (§4a). Never ship a layout that only works at desktop width |
| Copy lives in constants | `src/constants/copy.ts`, not string literals sprinkled in JSX |
| **Say it once, briefly** | No subtitles under page titles, no descriptions on self-explanatory cards/tiles, no helper sentences, no status line *and* badge for the same thing. A title + the data is the default; add text only if a user can't act without it |

---

## 1. Visual language

Société Générale: **flat, borderless, calm.** White and light-grey
surfaces, black ink, and SG red used sparingly as the accent.

- **Hierarchy = surface tone + whitespace.** Never borders, never shadows
  (floating overlays such as menus/dialogs are the only exception, and they
  live in `ui/`).
- **Red is for action and alarm**: primary CTA, active nav, "needs
  attention", current step. If everything is red, nothing is.
- **Black is the second accent**: headings, user chat bubbles, completed
  steps, the "recommended next step" banner, the recommendation block.
- **Status colours** (`success`, `warning`) are reserved for small status
  signals (badges, dots, trend text) — never large fills.

## 2. Tokens (`src/app/globals.css`)

### Colour
| Class | Token | Light | Dark | Use |
|---|---|---|---|---|
| `bg-sidebar` | `--sidebar` | `#F4F4F4` | `#1A1A1A` | Left navigation panel (grey chrome) |
| `bg-canvas` | `--canvas` | `#FFFFFF` | `#111111` | Main working area (white) |
| `bg-card` / `bg-muted` | `--card` / `--muted` | `#F6F6F6` | `#1C1C1C` | Cards & tiles placed on the white canvas |
| `bg-surface` | `--surface` | `#FFFFFF` | `#262626` | White tiles nested **inside** a grey card/panel |
| `bg-track` | `--track` | `#E6E6E6` | `#333333` | Progress / bar tracks, timeline rail |
| `bg-scrim` | `--scrim` | `rgb(0 0 0 / .32)` | `/ .6` | Modal backdrop |
| `bg-glass` | `--glass` | `rgb(246 246 246 / .85)` | `rgb(28 28 28 / .85)` | Frosted surfaces — always with `backdrop-blur-xl` (reserved; not currently used) |
| `text-ink` / `bg-ink` | `--ink` | `#000000` | `#FFFFFF` | Headings, strong values, inverse blocks |
| `text-ink-foreground` | `--ink-foreground` | `#FFFFFF` | `#000000` | Text on `bg-ink` |
| `text-foreground` | `--foreground` | `#333333` | `#E6E6E6` | Body text |
| `text-muted-foreground` | `--muted-foreground` | `#666666` | `#A3A3A3` | Secondary text (AA on every surface) |
| `bg-primary` / `text-primary` | `--primary` | `#E9041E` | `#E9041E` | SG red — CTAs, active, attention |
| `bg-primary-hover` | `--primary-hover` | `#C80319` | `#FF1F38` | Primary hover |
| `text-success` / `bg-success/10` | `--success` | `#1C7A48` | `#4CC38A` | Approved, low risk, positive trend |
| `text-warning` / `bg-warning/10` | `--warning` | `#A35C00` | `#F0A64B` | In review, medium risk |
| `bg-secondary` | `--secondary` | `#EBEBEB` | `#2A2A2A` | Secondary button fill |
| `bg-accent` | `--accent` | `#ECECEC` | `#2E2E2E` | Hover fill on grey |

Opacity modifiers on tokens are fine (`bg-primary/10`, `text-ink-foreground/70`).
Every token has a `.dark` value; brand red never changes.

### Themes
Themes are **token sets**, nothing else. Components never branch on the
theme — they use token classes, and the theme swaps the values underneath.
- `:root` = light (default) · `.dark` = dark, both in `globals.css`.
  The dark set keeps the same layering: chrome/cards one step off the
  canvas, nested tiles one step further (elevation reads lighter).
- `ThemeProvider` (`components/providers/theme-provider.tsx`, next-themes)
  puts the class on `<html>`, persists the choice (`STORAGE_KEYS.theme`)
  and follows the OS for "system". No flash: the script runs before paint.
- Users switch in the account menu → **Appearance** (Light · Dark ·
  System), items from `THEME_OPTIONS` (`constants/navigation.ts`).
- Brand artwork has a light- and dark-surface original; `BrandMark`
  shows the right one with CSS (`dark:hidden` / `dark:block`).
- **Adding a theme** (e.g. high contrast): add a `.<name> { … }` block in
  `globals.css` overriding every colour token, add the id to `THEMES`
  (`constants/design-tokens.ts`) and an entry to `THEME_OPTIONS`; if it
  needs `dark:` utilities too, extend `@custom-variant dark`.
- The `dark:` variant is for brand-asset swaps only; colour differences
  belong in tokens.

### Typography — two families, one modular scale
Fonts load in `src/app/layout.tsx`: **Montserrat** 500/600/700 (headings)
and **Source Sans 3** 400/600/700 (everything else).

**Scale: Minor Third (×1.2) on a 16px base.** Every size in the app is a
step on this scale. Tailwind's default `text-*` sizes are reset in
`globals.css` and remapped onto the steps, so `text-sm`, `text-lg`… can't
drift off-scale, and arbitrary sizes (`text-[15px]`) fail lint.

*Why Minor Third:* Sentinel is a dense, data-heavy governance tool. Steps of
1.2 give clear hierarchy without the oversized jumps of a Major Third (1.25)
or Perfect Fourth (1.333), which suit marketing pages, not tables, panels
and forms.

| Step | Tailwind | rem / px | Semantic role |
|---|---|---|---|
| +5 | `text-4xl` | 2.488 / 39.8 | `type-display` (md+) |
| +4 | `text-3xl` | 2.074 / 33.2 | `type-stat` (md+) · `type-display` (phones) |
| +3 | `text-2xl` | 1.728 / 27.6 | `type-title` (md+) · `type-stat` (phones) |
| +2 | `text-xl` | 1.44 / 23.0 | `type-title` (phones) |
| +1 | `text-lg` | 1.2 / 19.2 | `type-section`, product name in the lockup |
| 0 | `text-base` | 1 / 16 | `type-body`, `type-label` |
| −1 | `text-sm` | 0.833 / 13.3 | `type-caption`, nav, buttons, table cells |
| −2 | `text-xs` | 0.694 / 11.1 | `type-eyebrow`, badges |

| Role | Font | Weight / tracking | Use |
|---|---|---|---|
| `type-display` | Montserrat | 600, −0.02em | Home hero statement (one line on desktop) |
| `type-title` | Montserrat | 600, −0.02em | Page title (one per page) |
| `type-section` | Montserrat | 600, −0.01em | Card, section & panel titles |
| `type-stat` | Montserrat | 600, tabular | KPI numbers, scores |
| `type-label` | Source Sans | 600 | List titles, field values |
| `type-body` | Source Sans | 400, lh 1.5 | Reading text (body default) |
| `type-caption` | Source Sans | 400 | Supporting / secondary text |
| `type-eyebrow` | Source Sans | 600, +0.08em, uppercase | Overlines, table headers, group labels |

Responsive roles step down one step below `md`: display +5→+4, title
+3→+2, stat +4→+3. All other roles are the same size on every device.

`type-*` utilities set font/size/weight/tracking only — colour is always a
separate token class (`type-caption text-muted-foreground`). `h1`–`h6`
automatically get Montserrat + `text-ink`. The scale is mirrored in
`TYPOGRAPHY` (`src/constants/design-tokens.ts`).

### Shape — one curved system, four radii
Shape follows **what an element is**, never its size. Concentric: canvas
20 ⊃ surface 16 ⊃ tile 10, so nested corners stay parallel.

| Class | ≈px | Use |
|---|---|---|
| `rounded-pill` | full | **Anything you press or type into**: buttons, inputs, composer, voice bar, sidebar nav items, tabs, select triggers, chips, badges, avatars, status dots, progress |
| `rounded-canvas` | 20 | The big sheets: inset workspace canvas (lg+), dialogs |
| `rounded-surface` | 16 | Containers: cards, chat bubbles, menus, popovers |
| `rounded-tile` | 10 | Things nested inside a surface: Items, icon tiles, StepFlow tiles, menu items, table row highlight, tooltips, skeletons |
| `rounded-tail` | 4 | Speech-bubble corner and tooltip arrow only |

✱ Generic radii (`rounded`, `rounded-sm/md/lg/xl/2xl/full`, `rounded-[…]`)
fail lint. Tokens live in `globals.css` (`--radius-*`) and `RADII`
(`constants/design-tokens.ts`). New token → restart the dev server.

## 3. Surface layering

```
bg-sidebar (grey)  |  bg-canvas (white) — topbar + page
                   |   └─ Card tone="default" / tone="muted"   (soft grey #F6)
                   |       └─ Item variant="surface" / Card tone="surface" / IconTile tone="surface"  (white)
```
- **Left panel grey, working area white.** That split is the primary
  separation in the app — never add a border between them.
- **Inset canvas (lg+).** The white working area is a sheet with
  `rounded-canvas` corners and a 12px grey frame (top, right, bottom); the
  grey sidebar, frame and docked context panel read as one chrome around
  it. Below `lg` the canvas is full-bleed (no frame) — every pixel counts.
- Things on the **white canvas** are grey (cards, pattern tiles, composer,
  Sentinel chat bubbles). Things **inside a grey card/panel** are white.
- Conversation screens (Home, New Request) put content directly on the
  canvas — no wrapping card.
- Secondary buttons: `variant="secondary"` (grey) on the white canvas or on
  white tiles; `variant="outline"` (white) inside grey cards/panels.
- Pass `tone` to shared composites that can sit in either context
  (`EvidenceGrid tone="surface"`, `StatCard tone="surface"` inside a card/panel).
- `Card tone="attention"` (red tint) = needs user action.
  `Card tone="inverse"` (black) = decision/recommendation emphasis.

## 4. Layout

- Chrome: `WorkspaceShell` = `Sidebar` (grey, `w-64`) + white `bg-canvas`
  column (`Topbar` + page) + `PanelSlot` (grey context panel, when open).
  Rendered once by `src/app/(workspace)/layout.tsx`.
- **Brand lockup** (`BrandLockup`, in the sidebar and nav drawer): the
  official Société Générale logo (`BrandMark kind="logo"` →
  `/logo_dark.svg`, or `/logo_white.svg` in dark) **exactly as supplied —
  never recoloured, cropped or re-typeset** — with "Sentinel" (Montserrat
  semibold) stacked beneath it, starting under the SG wordmark. Sentinel is
  a product of SG, so it sits under the logo, never beside it.
- **Below `lg` the SG emblem alone is the menu button** (`BrandMark
  kind="emblem"` → `/sg_mark.svg` / `/sg_mark_white.svg`, the square taken
  unaltered from the logo; 44px target). No hamburger, no
  wordmark, no product name in the phone/tablet topbar.
- Every page uses `layout/page.tsx`:
  - `<Page>` — single scrolling column, `max-w-page` (→ wide/huge, §4a), `gap-6`.
  - `<Page fill>` — full-height column that manages its own scroll
    (conversation screens with a pinned composer).
  - `<PageHeader title description titleAddon back actions>` — always first.
- **Context panel = `SidePanel`**, rendered anywhere in the page. It is not
  a layout column: it registers with `PanelProvider`, its toggle appears in
  the topbar (red dot = attention), and it shows **fully expanded** — titled
  sections, no accordions, no icon rail. Grey like the sidebar, so content
  inside it is white. `defaultOpen` only where a panel is core to the task
  (New Request); dashboards (Home) keep it closed so the page stays clean.
- **Sidebar active state**: the row lifts to a white tile (`bg-surface`) on
  the grey sidebar, icon SG red, label `text-ink` semibold. Hover previews
  the tile at 60%. No rails, no borders.
- **Sidebar pin / collapse (lg+)**: pinned (default) = 256px, takes its own
  space. Collapse (`PanelLeftClose` in the sidebar header) = 64px icon rail,
  giving the page that width back; hovering or tabbing into the rail expands
  it *over* the page, where a `Pin` button keeps it open. On the rail the
  SG emblem sits exactly where the logo's square sits, group labels and
  item labels fade, the active item keeps its white tile, and the account
  row shrinks to the avatar. The choice persists per browser
  (`STORAGE_KEYS.sidebarPinned`, `usePersistentFlag`).
- **Account menu**: the whole user row (avatar · name · role) is the trigger
  — no separate chevron. Opens upward: name + email, Switch role ▸, Profile,
  Preferences, Notification settings, Help & support, Sign out (red).
  Items come from `ACCOUNT_MENU` in `constants/navigation.ts`.
- **Breadcrumbs only below first level.** Every sidebar destination is a
  first-level page and shows **no breadcrumb** (the sidebar already says
  where you are). A second-level route (e.g. `/requests/<id>`) renders
  `<TrailTitle title="…" />` and the topbar shows "Parent section / title",
  the parent being a link (`getParentNavItem`).
- **Topbar** right side: notifications, help, context-panel toggle. No
  status pills.
- Grid gaps: `gap-6` between cards, `gap-3`/`gap-4` inside them.
- Page titles in the topbar come from `NAV_ITEMS` — add routes there.

## 4a. Responsive — every device

Mobile-first: unprefixed classes are the **phone** layout; each prefix adds
behaviour from that width up. Tiers use Tailwind's breakpoints, mirrored in
`BREAKPOINTS` / `SHELL_BREAKPOINTS` (`constants/design-tokens.ts`); JS reads
them only through `useBreakpoint()` (`lib/use-media-query.ts`).

| Tier | Prefix | From | Shell | Content |
|---|---|---|---|---|
| Phone | — | 0 | Nav in a left drawer (85%, page stays tappable), opened by tapping the SG emblem · compact topbar (emblem · page title · bell) · context panel = full-width sheet | 1 column, page padding `px-4`, card padding 16px, tables → stacked lists, StepFlow vertical, pattern pills swipe on one line, hero CTA icon-only |
| Large phone | `sm:` | 640 | as phone; help icon returns | 2-up tiles (evidence, data fields), pills wrap & centre |
| Tablet | `md:` | 768 | drawer nav · full breadcrumb · panel = sheet (max 28rem) | 2-col grids, tables, StepFlow horizontal, full type steps, padding `px-6` |
| Desktop | `lg:` | 1024 | **persistent sidebar** · panel = overlay sheet | 2–4 col grids, padding `px-8` |
| Wide | `xl:` | 1280 | sidebar + **docked** context panel | 4-up evidence grids |
| Large | `2xl:` | 1536 | as wide | page container widens to 100rem; denser grids, side-by-side sections |
| Huge | `3xl:` | 1920 | as wide | 1920px+ / 4K / multi-monitor: container 120rem, centred — use extra columns, never stretch reading text |

Page containers (`<Page>`): `max-w-page` 80rem → `2xl:max-w-page-wide`
100rem → `3xl:max-w-page-huge` 120rem, centred (tokens in `globals.css`).
Reading text (chat, rationale paragraphs) keeps a comfortable measure
(≈ 65–80ch) at every tier: wide screens add columns, not longer lines.

Rules:
- **Chrome switches by tier, content never disappears.** If something
  lives in the panel on wide screens, its key action must still be
  reachable inline below `xl` (e.g. New Request's *Submit request* sits
  in the thread, under Sentinel's reply, not only in the draft panel).
- Panels never auto-open as a sheet — `defaultOpen` only applies when docked.
- Tables: keep `Table` from `md`; below it render the same rows as `Item`s
  (title, meta, status + risk). No sideways scrolling of data.
- Rows with trailing actions wrap the action under the text on phones.
- Use `h-dvh` (not `h-screen`) for full-height chrome so mobile browser
  bars never clip content. `viewport-fit=cover` is set; full-height pages
  pad the bottom with `env(safe-area-inset-bottom)` (iPhone home bar).
- **Touch targets ≥ 44px on phones.** Chrome icon buttons (topbar, panel
  close) use `Button size="icon-touch"` (44px → 36px from `md`).
- **Inputs are ≥ 16px on phones** (`Input` does this) — smaller text makes
  iOS Safari zoom the page on focus.
- **Conversation screens anchor the composer to the bottom on phones**
  (thumb reach), with suggestions directly above it and the statement in
  the open space; from `md` the hero is one centred group.
- Long example placeholders become `COMPOSER_COPY.compactPlaceholder`
  below `sm` (`Composer` handles it).
- Primitives already adapt (`Card` spacing, `StepFlow`, line `Tabs` scroll,
  `ChatBubble` width, `EvidenceGrid`, `DataFieldGrid`, `StatGrid`,
  `ActionBanner`, `Composer`) — compose them instead of re-solving layout.
- Verify every UI change at **390, 820, 1024, 1440, 1920 and 2560** wide.

## 4b. Conversation & voice

Sentinel is conversation-first: the user states intent, Sentinel does the
work and adapts — it never walks the user through a fixed stepper.
- **One conversation.** Home's composer is only the entry point; submitting
  opens New Request with the message, where the conversation lives.
- **Replies stream** (`StreamingText`) so Sentinel feels live; only the
  newest reply animates.
- **Adaptive, not a stepper.** Sentinel picks the branch from metadata:
  *ready* (one Submit), *clarify* (asks only the gap, offers one-tap
  answers), *expert review* (explains why). The **Request draft** panel
  fills in as the conversation goes; a one-line work trace shows what was
  checked. Actions belong to Sentinel's latest turn.
- **Voice and send are always both there**: a white (`outline`) icon-only
  voice button next to the red send button, on Home and in the thread. Never
  black beside red in one control — red stays the single accent.
  Home's voice opens `/requests/new?voice=1`, which starts listening.
- **Voice mode** (`Composer onVoice` → `VoiceBar`, `useVoiceConversation`):
  full duplex — the mic stays open while Sentinel speaks and talking over it
  interrupts the reply (barge-in). The user's words appear live; Sentinel's
  reply is spoken and typed in step. Everything said also lands in the
  thread as normal turns, so voice and text are one history. Spoken
  answers map onto the on-screen actions ("yes, pseudonymised",
  "submit it").
- Unsupported browser → toast (`VOICE_COPY.unsupported`), never a dead button.
- **A voice session is framed as a call.** The `VoiceBar` shows "Voice call"
  with a running timer (`0:42`), live status / transcript, mute and a red
  hang-up. The thread logs `CallEvent` markers, centred between turns:
  *Voice call started · 14:02* and *Voice call ended · 2:34 · 14:05*
  (*couldn't connect* + toast if the mic is blocked).
- **Entry screens** (Home, empty New Request) open with `IntakeHeading`:
  a quiet "Bonjour, {firstName}" eyebrow and the display statement with
  its key word in red. No decorative brand marks (bars, squares) — they
  read as a condensed SG logo; the official logo is the only brand device. Left-aligned on phones, centred from `md`. New Request offers
  `StarterCards`: the pilot scenario as the featured black card, the rest
  grey; tapping one sends it.
- Prototype speech = browser Web Speech API (`lib/speech.ts`); a real
  streaming STT/TTS connector replaces those hooks without UI changes.

## 5. Component inventory

### `src/components/ui/` — primitives (generic, `cva` variants)
| Component | Variants / props | Use for |
|---|---|---|
| `Button` | `default` (red) · `ink` (black) · `outline` (white) · `secondary` (grey) · `ghost` · `suggestion` (quiet prompt chip: no fill, muted text — for suggestions under an input, so the input stays the focus) · `link` · `destructive`; sizes `xs sm default lg icon*`, `icon-touch` (44px on phones) | Every action. Pill-shaped |
| `Badge` | `neutral attention success warning inverse destructive default secondary outline`; size `default lg` | Status / count pills |
| `Card` (+ `Header Title Description Action Content Footer`) | `tone: default muted surface attention inverse`, `size: sm default lg`, `interactive`, `asChild` | Every content group; clickable tiles via `asChild` |
| `Item` (+ `Group Media Content Title Description Actions`) | `variant: plain muted surface`, `size: default sm flush`, `align`, `interactive`, `asChild` | Any "icon + text + action" row or tile |
| `IconTile` | `tone: neutral surface attention primary inverse subtle plain`, `size: sm md lg`, `shape: square circle` | Icon holder in rows, cards, banners |
| `Icon` | `name: IconName` | Render a data-driven icon (registry in `icon.tsx`) |
| `Chip` / `ChipGroup` | `tone: muted surface`, `size` | Non-interactive tags (sources, request tags) |
| `DataField` / `DataFieldGrid` | `label value media`; grid `columns 1/2/3` | Label–value pairs |
| `StatValue` `StatLabel` `StatMeta` | `tone` | KPI building blocks |
| `StatusDot` | `tone: primary success warning ink muted`, `size`, `pulse` | Live / risk indicators |
| `Progress` | `tone: primary ink`, `size: sm default lg`, `value max` | Confidence, completion (native `<progress>`) |
| `BarList` | `items: {id,label,value}[]` | Ranked horizontal bars |
| `Sparkline` | `data: number[]` | Tiny trend line |
| `StepFlow` | `steps: {id,icon,title,description?,state}[]`; state `complete current upcoming default emphasis` | Approval paths, process flows |
| `StageTrail` | `stages, activeIndex` | Inline numbered stage progress |
| `Timeline` | `events: {id,date,title,description?}[]` | History / audit trail |
| `Input` | `variant: filled ghost`, `size: default lg` | Text input |
| `Tabs` | list `variant: default line` | Section tabs (use `line`) |
| `Accordion` (+ `Item Trigger Content`) | radix, `type single/multiple` | Collapsible sections (flat, animated) — not for panels |
| `Table` (+ parts) | — | Tabular lists, borderless rows |
| `VoiceOrb` | `state: idle listening thinking speaking`, `size: md lg` | Voice-mode presence: red ripples = your turn, black equaliser = Sentinel speaking |
| `BrandMark` | `kind: logo emblem`, `size: sm md` | Official SG logo / emblem, light or dark original by theme — never an `<img>` in feature code |
| `Sheet` | `side`, `tone: popover chrome`, `size: default panel` | Drawers: nav drawer & context panel below `xl` (`tone="chrome" size="panel"`) |
| `Avatar`, `Dialog`, `DropdownMenu`, `Select`, `HoverCard`, `Tooltip`, `Separator`, `Skeleton`, `Sonner` | shadcn | Overlays & misc |

### `src/components/shared/` — app composites (used by 2+ features)
| Component | Use for |
|---|---|
| `StatCard` / `StatGrid` | KPI tile (Home, My requests, Monitoring); `tone` for nesting |
| `ActionBanner` | "Recommended next step" strip + CTAs (black by default) |
| `ChatBubble` / `ChatThread` | Conversation turns (user = black, Sentinel = grey) |
| `Composer` | Chat input; `variant: hero pinned`; with `onVoice`, a white icon-only voice button sits next to send; long placeholders shorten on phones |
| `StreamingText` | Sentinel replies type in word by word (text mode) or in step with its voice (`wordsPerSecond`); caret while streaming; honours reduced motion |
| `VoiceBar` | In-call strip replacing the composer: orb, "Voice call" + timer, live transcript, mute, red hang-up |
| `CallEvent` | Call-log marker in a thread: started / ended (+ duration) / failed, with time |
| `IntakeHeading` | Entry-screen statement: greeting eyebrow, display title with red key word |
| `HighlightedText` | Render `ReplySegment[]` with emphasised segments |
| `EvidenceGrid` | Grid of source/evidence tiles; `tone: muted` (canvas) / `surface` (in a card) |
| `SectionHeader` / `Section` | Titled group placed directly on the canvas |
| `RequestStatusBadge` · `RiskBadge` · `RiskIndicator` · `ApprovalStatusBadge` | Domain status → visual, via `constants/status.ts` |
| `SidePanel` | Context panel: `title`, `sections` (`id title count tone content`), `footer`, `defaultOpen`. Docks at `xl`, sheet below; toggled from the topbar |
| `PlaceholderScreen` | Not-yet-designed routes |

### `src/components/layout/`
`WorkspaceShell`, `BrandLockup`, `page-trail.tsx` (`TrailProvider`, `TrailTitle`),
`Sidebar` (pin/collapse rail) / `SidebarDrawer` (+ `SidebarLogo`, `SidebarNav*`,
`SidebarFooter` = account menu incl. role switch + Appearance), `Topbar`, `panel-context.tsx`
(`PanelProvider`, `usePanel`, `PanelSlot`), and `page.tsx` (`Page`, `PageHeader`).

### `src/components/providers/`
`ThemeProvider` — global theme (see §2 Themes). Mounted once in `app/layout.tsx`.

### `src/lib/` — hooks & helpers (no data access)
`cn` (tailwind-merge aware of `type-*`), `useBreakpoint` / `useMediaQuery`,
`usePersistentFlag` (localStorage flag), `useElapsedSeconds` (call timer),
`formatDuration` / `formatClockTime` (`format.ts`), `useVoiceConversation` +
`speech.ts` (Web Speech wrappers), `getParentNavItem` (breadcrumbs).

### Domain → visual mapping
`src/constants/status.ts` is the **only** place a business state (request
status, risk level, approval step, alert severity) is tied to a badge /
tile / dot variant. Views read from it and never pick colours.

## 6. Source-of-truth files

Change these together:
- `src/app/globals.css` — tokens, type scale, base layer.
- `src/app/layout.tsx` — font loading, `ThemeProvider`, viewport/theme colour.
- `src/constants/design-tokens.ts` — TS mirror of tokens, type scale, breakpoints.
- `src/lib/use-media-query.ts` — the only JS breakpoint reader.
- `src/constants/status.ts` — domain → variant mapping.
- `src/components/ui/*`, `src/components/shared/*`, `src/components/layout/*`.
- `eslint.config.mjs` — the guardrails that enforce this document.
