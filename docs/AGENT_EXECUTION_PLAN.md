# Agent Execution Plan

## Mission & Success Criteria

- Deliver the Website Drafting Tool at `/draft`, guiding clients through archetype → IA → content → visual → wireframes → SEO → integrations → export.
- Persistence: keep the single `project` dossier in memory with localStorage save/import; export JSON + HTML (optional PDF) via FileSaver/html2pdf.
- Definition of Done:
  - `/draft` route renders the full multi-pane experience, all modules navigable, export works.
  - ≥6 targeted tests (shell render, drag/sort, tree ops, schema validation, export, SEO input).
  - TypeScript strict, ESLint clean, no unused deps, Prettier formatted.

## Flow Modules & Acceptance

1. **Archetype Picker** – Card grid selects archetype, seeds sitemap + starter page types, shows journey hints.
2. **IA / Card Sort** – Drag topic chips into groups (SortableJS) with add/rename/delete; groups promote to nav labels.
3. **IA / Tree + URL Map** – Editable nav tree with nesting, slug generation/dup checks, breadcrumbs toggle, Mermaid sitemap preview.
4. **Content Modeling** – Manage page types and reusable content fields; enforce kind/required metadata; optional SEO defaults + JSON-LD.
5. **Visual Direction** – Style tiles (palette, fonts, sample components) plus element-collage grid with notes.
6. **Wireframes** – Section stencil library (hero, features, services, testimonials, pricing, FAQ, gallery, contact, newsletter) with drag-to-order recipes per page.
7. **SEO Station** – Per-page title/meta counters, canonical, OG/Twitter fields, JSON-LD textarea + template presets, external validator links.
8. **Integrations Matrix** – Rows for area/provider/placement/notes across forms, booking, map, newsletter, chat, payments, search, video.
9. **Export** – Build `project.json` and `summary.html`, render Mermaid sitemap, list content+visual+wireframe+SEO+integrations, offer JSON/HTML/PDF downloads.
10. **System Shell & Help Pane** – Three-pane layout with stepper navigation, contextual help/details, sticky header with Export controls.

## Coding Rails

- Tech stack: Next.js App Router, React, TypeScript, Tailwind, shadcn/ui, Radix.
- State: React Context + reducer preferred (single `project` source of truth); persist via localStorage debounce (~500ms).
- Validation: Zod (project schema as specified in `AGENTS.md`).
- Drag/sort: SortableJS; diagrams: Mermaid; export: FileSaver + html2pdf.js.
- Styling: Tailwind utilities only, no CSS-in-JS; limit custom CSS to `globals.css`.
- Components: small, colocated in `src/modules/<module>/`.
- Code-split heavy visuals (e.g., Mermaid renderers) to keep bundle lean.
- Ignore set (hard stop): `node_modules/**`, `.next/**`, `.git/**`, `coverage/**`, `public/fonts/**`, `docs/archive/**`, `Template_archive/**`, `.internal/**`, `docs/ai-agents/**`, `docs/AI_PROMPTING_EXAMPLES.md`, `AI_GUIDANCE_OPTIMIZATION_PLAN.md`, `REFINEMENT_PLAN_TRACKING.md`.

## Milestones (V1)

- **M1 Shell & Store** – 3-pane `/draft` scaffold, context store + persistence, initial tests for render/persist.
- **M2 Archetype** – Picker seeds nav + page types; tests ensure defaults persist.
- **M3 IA** – Card sort & tree editors wired with slug guard and Mermaid output; drag/slug/diagram tests.
- **M4 Content Modeling** – Page type/field editors with validation; required-field tests.
- **M5 Visual Direction** – Style tiles & collage placeholders with state persistence; palette tests.
- **M6 Wireframes** – Section stencil ordering saved per page; ordering tests.
- **M7 SEO Station** – SEO inputs with char guidance and JSON-LD area; ensures data persists & JSON-LD intact.
- **M8 Integrations** – Matrix add/remove rows; row management tests.
- **M9 Export** – JSON + HTML + PDF actions; export builder tests confirm output.
- **M10 Polish** – Accessibility passes, focus order, labeled inputs, minimal empty states/toasts.

## What NOT to Change

- No analytics, auth, database, or external telemetry.
- Do not expand scope beyond `/draft` modules defined above.
- Keep bundle lean: avoid extra UI frameworks or unused deps.
- Leave unrelated parts of the template untouched (outside `src/app/draft/**`, `src/modules/**`, shared libs/components necessary for the tool).
