import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

/* ---------------------------------------------------------------------------
 * Design-system guardrails (see DESIGN_SYSTEM.md). These turn the written
 * rules into build failures so they hold no matter who — or what — edits UI.
 * ------------------------------------------------------------------------- */

const PALETTE =
  "slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|white|black";
const COLOR_UTILS =
  "bg|text|border|ring|outline|fill|stroke|from|via|to|divide|decoration|placeholder|shadow|accent|caret";

// Raw Tailwind palette colours, e.g. bg-gray-100, text-red-800, bg-white.
const RAW_PALETTE = `(^|[\\s:"'\`])(${COLOR_UTILS})-(${PALETTE})(-\\d{2,3})?(\\/\\d+)?(?=$|[\\s"'\`])`;
// Hex / rgb / arbitrary colour values inside class strings, e.g. bg-[#fff].
const ARBITRARY_COLOR = "-\\[(#|rgb|hsl|oklch|var\\()";
// Inline font families.
const ARBITRARY_FONT = "font-\\[";

const classStringRules = (pattern, message) => [
  { selector: `Literal[value=/${pattern}/]`, message },
  { selector: `TemplateElement[value.raw=/${pattern}/]`, message },
];

const TOKEN_RULES = [
  ...classStringRules(
    RAW_PALETTE,
    "Raw Tailwind palette colour. Use a design token class (bg-surface, bg-muted, text-ink, text-muted-foreground, bg-primary…) — see DESIGN_SYSTEM.md §2.",
  ),
  ...classStringRules(
    ARBITRARY_COLOR,
    "Arbitrary colour value. Add/extend a token in src/app/globals.css instead.",
  ),
  ...classStringRules(
    ARBITRARY_FONT,
    "Arbitrary font family. Only Montserrat (font-heading) and Source Sans 3 (font-sans) are allowed.",
  ),
  ...classStringRules(
    "(^|[\\s:\"'`])rounded(-(t|r|b|l|s|e|tl|tr|br|bl|ss|se|es|ee))?((-(xs|sm|md|lg|xl|2xl|3xl|4xl|full))?(?=$|[\\s\"'`\\]])|-\\[)",
    "Off-system radius. Use the shape tokens: rounded-pill (controls), rounded-canvas (sheets), rounded-surface (cards, bubbles, menus), rounded-tile (nested items), rounded-tail — see DESIGN_SYSTEM.md §2.",
  ),
  ...classStringRules(
    "(^|\\s)text-\\[[0-9.]+(px|rem|em)\\]",
    "Arbitrary font size. Use a step of the type scale (type-* roles, or text-xs…text-4xl) — see DESIGN_SYSTEM.md §2.",
  ),
];

// Flat design: no borders / drop shadows in feature code.
const FLAT_RULES = [
  ...classStringRules(
    "(^|\\s)(border|border-[trblxy]|border-[248]|border-[trblxy]-[248]|border-dashed|border-dotted)(?=$|\\s)",
    "Flat design — no borders. Separate content with surface tone (canvas → surface → muted) and spacing.",
  ),
  ...classStringRules(
    "(^|\\s)shadow(-(xs|sm|md|lg|xl|2xl))?(?=$|\\s)",
    "Flat design — no drop shadows on in-page content (only floating overlays in src/components/ui may use elevation).",
  ),
  ...classStringRules(
    "(^|\\s)ring-1(?=$|\\s)",
    "Flat design — no hairline rings as borders.",
  ),
];

/** Raw interactive elements are only allowed as the direct child of a
 *  primitive rendered with `asChild` (e.g. <Card asChild><button>…). */
const RAW_ELEMENT_NAMES = new Set(["button", "input", "textarea", "select"]);
const designSystemPlugin = {
  rules: {
    "no-raw-interactive-elements": {
      meta: { type: "problem", schema: [] },
      create(context) {
        return {
          JSXOpeningElement(node) {
            if (node.name.type !== "JSXIdentifier" || !RAW_ELEMENT_NAMES.has(node.name.name)) return;
            const parent = node.parent?.parent;
            const viaAsChild =
              parent?.type === "JSXElement" &&
              parent.openingElement.attributes.some(
                (attr) => attr.type === "JSXAttribute" && attr.name.name === "asChild",
              );
            if (!viaAsChild) {
              context.report({
                node,
                message: `Raw <${node.name.name}>. Use the design-system primitive (Button, Input, Select…) from src/components/ui; to make a Card/Item clickable use \`asChild\`.`,
              });
            }
          },
        };
      },
    },
  },
};

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([".next/**", "out/**", "_next/**", "build/**", "next-env.d.ts"]),

  // 1. Everywhere in src: no inline styles, no raw colours/fonts.
  {
    files: ["src/**/*.{ts,tsx}"],
    rules: {
      "react/forbid-dom-props": [
        "error",
        {
          forbid: [
            {
              propName: "style",
              message:
                "No inline styles. Use token classes / cva variants; for dynamic values use a primitive (e.g. Progress).",
            },
          ],
        },
      ],
      "react/forbid-component-props": [
        "error",
        {
          forbid: [
            {
              propName: "style",
              message: "No inline styles. Use token classes / cva variants.",
            },
          ],
        },
      ],
      "no-restricted-syntax": ["error", ...TOKEN_RULES],
    },
  },

  // 2. Feature code (pages, views, shared, layout): flat + primitives only.
  {
    plugins: { "design-system": designSystemPlugin },
    files: [
      "src/app/**/*.{ts,tsx}",
      "src/components/views/**/*.{ts,tsx}",
      "src/components/shared/**/*.{ts,tsx}",
      "src/components/layout/**/*.{ts,tsx}",
    ],
    rules: {
      "no-restricted-syntax": ["error", ...TOKEN_RULES, ...FLAT_RULES],
      "design-system/no-raw-interactive-elements": "error",
    },
  },

  // 3. MVC: components never fetch data. Pages call controllers and pass props.
  {
    files: ["src/components/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@/controllers", "@/controllers/*"],
              message:
                "Views are presentational. Call controllers in the route's page.tsx / layout.tsx and pass data as props.",
            },
            {
              group: ["@/mocks", "@/mocks/*"],
              message: "Only controllers may read mock data.",
            },
          ],
        },
      ],
    },
  },

  // 4. Models are plain serializable types — no React/lucide imports.
  {
    files: ["src/models/**/*.ts"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: [
            { name: "lucide-react", message: "Models use IconName strings; resolve with <Icon name=… />." },
            { name: "react", message: "Models are framework-agnostic data shapes." },
          ],
        },
      ],
    },
  },
]);

export default eslintConfig;
