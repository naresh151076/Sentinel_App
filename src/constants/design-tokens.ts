/**
 * Typed mirror of the CSS tokens in src/app/globals.css, for the rare case a
 * value is needed in TS (e.g. a chart library that takes colours as props).
 * CSS is the source of truth — change both together. Never use these to build
 * inline styles in components; use the Tailwind token classes instead.
 */
export const COLORS = {
  primary: "#E9041E",
  primaryHover: "#C80319",
  ink: "#000000",
  foreground: "#333333",
  mutedForeground: "#666666",
  sidebar: "#F4F4F4",
  canvas: "#FFFFFF",
  surface: "#FFFFFF",
  muted: "#F6F6F6",
  track: "#E6E6E6",
  success: "#1C7A48",
  warning: "#A35C00",
} as const;

export const TYPOGRAPHY = {
  headingFontFamily: "Montserrat",
  bodyFontFamily: "Source Sans 3",
  headingTracking: "-0.02em",
  bodyLineHeight: 1.5,
  /** Modular scale: Minor Third (×1.2) on a 16px base. */
  scaleRatio: 1.2,
  baseSizePx: 16,
  /** Steps of the scale (Tailwind text-* sizes are remapped to these). */
  steps: {
    "text-xs": { step: -2, rem: 0.694 },
    "text-sm": { step: -1, rem: 0.833 },
    "text-base": { step: 0, rem: 1 },
    "text-lg": { step: 1, rem: 1.2 },
    "text-xl": { step: 2, rem: 1.44 },
    "text-2xl": { step: 3, rem: 1.728 },
    "text-3xl": { step: 4, rem: 2.074 },
    "text-4xl": { step: 5, rem: 2.488 },
  },
  /** Semantic roles (@utility type-* in globals.css) → scale step. */
  roles: {
    "type-display": "text-4xl",
    "type-stat": "text-3xl",
    "type-title": "text-2xl",
    "type-section": "text-lg",
    "type-label": "text-base",
    "type-body": "text-base",
    "type-caption": "text-sm",
    "type-eyebrow": "text-xs",
  },
} as const;

/** Derived from --radius: 0.375rem. */
export const RADIUS = {
  sm: "3.6px",
  md: "4.8px",
  lg: "6px",
  xl: "8.4px",
  full: "9999px",
} as const;

export type ColorToken = keyof typeof COLORS;
export type TypeRole = keyof typeof TYPOGRAPHY.roles;
export type TypeScaleStep = keyof typeof TYPOGRAPHY.steps;

/**
 * Device tiers — Tailwind's default breakpoints (mobile-first: base styles
 * are mobile, each prefix adds behaviour from that width up). Keep CSS
 * prefixes and these values in step; JS reads them via useMediaQuery.
 *
 *   tier      prefix  min width  shell
 *   mobile    —        0         drawer nav · compact topbar · sheets full width
 *   large phone sm:   640        2-up tiles
 *   tablet    md:     768        drawer nav · 2-col grids · tables
 *   desktop   lg:    1024        persistent sidebar · panel as overlay sheet
 *   wide      xl:    1280        context panel docks beside the page
 *   large     2xl:   1536        wider page container, denser grids
 *   huge      3xl:   1920        widest container (1920px+, 4K, multi-monitor);
 *                                content is capped and centred, never stretched
 */
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
  "3xl": 1920,
} as const;

/** Page container max widths per tier (globals.css --container-page*). */
export const PAGE_WIDTHS = {
  default: "80rem",
  "2xl": "100rem",
  "3xl": "120rem",
} as const;

/** localStorage keys for persisted UI preferences. */
/**
 * Shape system — the only radii in the app (`rounded-<name>`), mirrored from
 * globals.css. pill = controls, canvas = big sheets, surface = containers,
 * tile = nested items, tail = bubble corner / tooltip arrow.
 */
export const RADII = {
  pill: "9999px",
  canvas: "1.25rem",
  surface: "1rem",
  tile: "0.625rem",
  tail: "0.25rem",
} as const;

export const STORAGE_KEYS = {
  sidebarPinned: "sentinel.sidebar.pinned",
  theme: "sentinel.theme",
} as const;

/** Theme ids. Each (except "system") is a token block in globals.css. */
export const THEMES = ["light", "dark", "system"] as const;
export type ThemeId = (typeof THEMES)[number];

/** Dark-theme values of the colour tokens (globals.css `.dark`). */
export const DARK_COLORS = {
  primary: "#E9041E",
  primaryHover: "#FF1F38",
  ink: "#FFFFFF",
  foreground: "#E6E6E6",
  mutedForeground: "#A3A3A3",
  sidebar: "#1A1A1A",
  canvas: "#111111",
  surface: "#262626",
  muted: "#1C1C1C",
  track: "#333333",
  success: "#4CC38A",
  warning: "#F0A64B",
} as const;

export type Breakpoint = keyof typeof BREAKPOINTS;

/** Where the persistent chrome switches on. */
export const SHELL_BREAKPOINTS = {
  /** Sidebar is persistent from here; below it lives in a drawer. */
  sidebar: "lg",
  /** Context panel docks from here; below it opens as an overlay sheet. */
  panelDock: "xl",
} as const satisfies Record<string, Breakpoint>;
