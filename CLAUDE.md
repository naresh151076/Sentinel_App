@AGENTS.md
@PROJECT_GUIDE.md
@DESIGN_SYSTEM.md
@PRODUCT_CONTEXT.md

# Standing instructions for every coding prompt in this repo

1. **Design system first — always.** Before writing or changing any UI,
   follow `DESIGN_SYSTEM.md` §0: check the component inventory (§5) and
   `src/components/ui` + `src/components/shared`; reuse → extend with a
   variant → create only if missing (and add it to the inventory).
2. **No inline styling of any kind**: no `style={}`, no raw palette or hex
   colours, no arbitrary fonts, no borders/shadows in feature code. Use the
   tokens and `type-*` scale from `src/app/globals.css`.
3. **Two fonts only**: Montserrat (headings) + Source Sans 3 (body).
4. **MVC**: models = serializable types; mocks only behind controllers;
   pages await controllers and pass props; views are presentational.
5. **Look & feel**: flat Société Générale style — white/light-grey surfaces,
   black ink, SG red as a sparing accent, one curved shape system (pill
   controls · surface cards · tile nested · canvas sheets), no borders.
6. **Every device**: mobile-first and verified at 390 / 820 / 1024 / 1440 / 1920 / 2560
   wide (`DESIGN_SYSTEM.md` §4a). Sizes only from the Minor Third type
   scale (§2).
7. **Finish every change with `npm run lint` and `npx tsc --noEmit`** —
   both must pass (lint enforces rules 2–4).
