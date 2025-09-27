# Website Drafting Tool — Development Plan

## Context

- You are starting from a local copy of the **Next-Tailwind-Template** already running on port 3000.
- GitHub remote can be added later; this plan assumes local development first.

## Toolchain

- Node (per template), npm.
- Next.js App Router, TypeScript, Tailwind, shadcn/ui, Radix.
- Additional deps to add (if not present): `sortablejs`, `@types/sortablejs`, `zod`, `file-saver`, `html2pdf.js`, `mermaid`.
- Tests: Jest + @testing-library/react (already in template).

## Folder Structure (adds)

- `src/app/draft/`
- `src/modules/{archetype,ia,content,visual,wireframes,seo,integrations,export}/`
- `src/lib/{schema.ts,store.ts,mermaid.ts,export.ts}`
- `__tests__/` (new tests colocated or mirrored by module)

## Coding Rules

- TypeScript strict; no `any` where avoidable.
- Tailwind utilities only; minimal additions to `globals.css`.
- Radix + shadcn for inputs, dialogs, tabs.
- Components small and single-purpose.
- Code-split module routes (lazy import heavy tools like Mermaid).

## State Model

- React Context with reducer:
  - `state.project: z.infer<typeof zProject>`
  - `dispatch(action)` for CRUD operations.
- Persist `state.project` to localStorage (`draft_project_v1`) with a 500ms debounce.

## Milestones & Tasks (V1)

**M1. Shell + Store**

- Create `/draft` 3-pane shell with stepper.
- `src/lib/schema.ts` with `zProject` per AGENTS.md.
- `src/lib/store.ts` with Context/Reducer + localStorage.
- **Tests**: shell renders; store init with defaults; persistence smoke.

**M2. Archetype**

- Picker cards; on select, seed `ia` and `pageTypes`.
- **Tests**: selection seeds defaults; state persists.

**M3. IA**

- `SortAndGroup` with SortableJS; promote to menu.
- `Tree` editor (nest, rename, delete); slug guard; breadcrumbs toggle.
- Mermaid sitemap preview.
- **Tests**: drag-drop grouping; slug collision warning; mermaid string contains expected nodes.

**M4. Content Modeling**

- PageType list + editor (field add/remove; required flags; simple validation).
- **Tests**: field creation, required enforcement.

**M5. Visual**

- Style tiles (palette chips, font list, sample components).
- Element collage grid with note fields.
- **Tests**: palette add/remove, persisted values.

**M6. Wireframes**

- Section stencils and ordering per page (SortableJS).
- **Tests**: ordering persisted; sections serialize.

**M7. SEO Station**

- Inputs for page SEO + OG/Twitter; JSON-LD textarea with templates.
- External validation links open in new tab.
- **Tests**: length counters; json-ld kept intact; canonical optional.

**M8. Integrations**

- Matrix rows with area/provider/placement/notes.
- **Tests**: add/remove rows.

**M9. Export**

- `src/lib/export.ts` to:
  - Return `project.json` (Blob) and `summary.html` (string) from state.
  - “Download JSON/HTML/PDF” buttons (PDF via html2pdf.js).
- **Tests**: export returns non-empty JSON; HTML includes sections.

**M10. Polish**

- Keyboard focus order; labels; aria attributes on critical controls.
- Minimal empty states and toasts.

## Test Plan (minimum)

- 6–10 unit/interaction tests:
  1. Store init + persist.
  2. Archetype seed.
  3. IA grouping drag.
  4. Tree slug conflict block.
  5. Content field required.
  6. Export builder returns both artifacts.

## Scripts

- `npm run dev` — dev server
- `npm run build` — prod build
- `npm test` — unit tests
- `npm run lint` — linting/formatting

## Acceptance Criteria (V1)

- All modules accessible from the stepper.
- No TS errors; ESLint clean.
- Export produces valid JSON (`zProject.parse` passes) and readable HTML summary; PDF downloads.

## Risks / Mitigation

- **Bundle size** — code-split heavy modules; don’t import Mermaid in shell.
- **Drag & drop edge cases** — constrain SortableJS handles; debounce writes.
- **Complex SEO authoring** — keep JSON-LD freeform text area with examples instead of a full builder.

## Next Steps (post-V1)

- Import/merge multiple sessions; preset libraries for archetypes; optional i18n; optional basic theming tokens; optional CMS schema export.
