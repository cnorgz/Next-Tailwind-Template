# Tasks Ledger

## Now

1. Scaffold the `/draft` three-pane shell (Steps/Canvas/Details) with a disabled Export control.
   - Acceptance: Shell renders in Next.js dev, navigation list visible, Export button disabled.
2. Implement `src/lib/store.ts` context + reducer with localStorage persistence.
   - Acceptance: State initializes from schema defaults and persists to `draft_project_v1` after edits.
3. Add initial shell/store tests.
   - Acceptance: Jest suite covers shell render and store initialization/persistence paths.

## Backlog

- M1 Shell & Store – `/draft` scaffold, context store, persistence smoke tests.
- M2 Archetype – Picker seeds default IA and page types with persistence.
- M3 IA – Card sort + tree editors wired with slug guard and Mermaid output.
- M4 Content Modeling – Page type/field editors with validation guards.
- M5 Visual Direction – Style tiles and collage placeholders with state persistence.
- M6 Wireframes – Section stencil ordering saved per page.
- M7 SEO Station – SEO inputs with counters and JSON-LD workspace.
- M8 Integrations – Matrix rows for area/provider/placement/notes.
- M9 Export – JSON/HTML/PDF outputs via FileSaver/html2pdf.js.
- M10 Polish – Accessibility, empty states, and toasts across modules.

## Done

- _(empty)_

## Blocked / Decisions Needed

- None at this time.
