# Website Drafting Tool — AGENT RULES (Codex CLI)

## Mission

Implement an interactive **Website Drafting** tool inside this Next.js + Tailwind project. It scaffolds a website with the client by guiding decisions across: archetype → IA (card sort + tree) → content modeling → visual direction → wireframes → SEO → integrations → export (JSON + HTML summary + optional PDF).

## Scope (V1)

- Route: `/draft` containing the entire tool.
- Output:
  1. `project.json` (single JSON dossier in-memory; download via FileSaver)
  2. `summary.html` (rendered string + downloadable; optional PDF via html2pdf.js)
- Persistence: localStorage (import/export JSON). No backend.
- Supported languages: EN only for V1 (copy kept neutral).
- Accessibility: keyboard focus order, labeled inputs, semantic headings. Do not block on full WCAG; keep obvious a11y good practices.

## Tech Constraints

- **Next.js App Router, React, TypeScript, Tailwind** (already present).
- **UI**: shadcn/ui + Radix primitives.
- **State**: React Context + reducer OR Zustand (choose one; prefer Context to avoid new dep).
- **Validation**: Zod.
- **Drag/sort**: SortableJS (for card grouping and module ordering).
- **Diagrams**: Mermaid (string generation + client render).
- **Export**: FileSaver + html2pdf.js.
- **No CSS-in-JS**, no extra design frameworks, keep bundle lean. Code-split per module.
- **No analytics/telemetry** in V1.

## File/Folder Map (create if missing)

- `src/app/draft/page.tsx` — 3-pane shell (Steps | Canvas | Details)
- `src/app/draft/layout.tsx` — shell layout wrappers if needed
- `src/modules/archetype/*`
- `src/modules/ia/*` (card-sort, tree, url-map)
- `src/modules/content/*` (page types, fields, content graph)
- `src/modules/visual/*` (style tiles, element collage)
- `src/modules/wireframes/*` (section stencils ordering)
- `src/modules/seo/*` (title/meta/og/twitter/json-ld)
- `src/modules/integrations/*` (matrix & config)
- `src/modules/export/*` (export service + HTML summary)
- `src/components/*` (generic UI parts)
- `src/lib/schema.ts` (Zod project shapes)
- `src/lib/store.ts` (context + reducer, localStorage persistence)
- `src/lib/mermaid.ts` (helpers to render sitemap/content graph diagrams)
- `__tests__/` for unit/interaction tests

## Data Model (Zod shape skeleton)

Represent the single source of truth. Use exact keys below.

```ts
export const zProject = z.object({
  meta: z.object({
    name: z.string().min(1),
    createdAt: z.string(), // ISO
    updatedAt: z.string(), // ISO
    version: z.string().default("1"),
  }),
  archetype: z.enum([
    "brochure",
    "services_booking",
    "portfolio",
    "blog",
    "ecommerce_lite",
    "docs_kb",
  ]),
  ia: z.object({
    primaryNav: z.array(
      z.object({
        id: z.string(),
        label: z.string(),
        slug: z.string(),
        children: z.array(z.any()).default([]),
      })
    ),
    footerNav: z.array(
      z.object({
        id: z.string(),
        label: z.string(),
        slug: z.string(),
        children: z.array(z.any()).default([]),
      })
    ),
    urlMap: z.array(
      z.object({ id: z.string(), path: z.string(), parentId: z.string().nullable() })
    ),
    breadcrumbs: z.boolean().default(false),
  }),
  pageTypes: z.array(
    z.object({
      type: z.string(),
      fields: z.array(
        z.object({
          key: z.string(),
          kind: z.enum([
            "text",
            "rich",
            "image",
            "media",
            "number",
            "bool",
            "select",
            "list",
            "date",
          ]),
          required: z.boolean().default(false),
        })
      ),
      seo: z
        .object({
          titlePattern: z.string().optional(),
          metaDescriptionPattern: z.string().optional(),
          canonical: z.string().optional(),
        })
        .default({}),
      social: z
        .object({
          og: z
            .object({
              title: z.string().optional(),
              description: z.string().optional(),
              image: z.string().optional(),
            })
            .default({}),
          twitter: z
            .object({
              card: z.string().optional(),
              title: z.string().optional(),
              description: z.string().optional(),
              image: z.string().optional(),
            })
            .default({}),
        })
        .default({}),
      structuredData: z.any().optional(),
    })
  ),
  content: z.object({
    reusableTypes: z
      .array(
        z.object({
          type: z.string(),
          fields: z.array(
            z.object({ key: z.string(), kind: z.string(), required: z.boolean().default(false) })
          ),
        })
      )
      .default([]),
  }),
  visual: z.object({
    palette: z.array(z.string()).default([]),
    fonts: z.array(z.string()).default([]),
    tone: z.object({
      formality: z.number().min(0).max(10).default(5),
      energy: z.number().min(0).max(10).default(5),
      warmth: z.number().min(0).max(10).default(5),
    }),
    references: z.array(z.string()).default([]), // image URLs
  }),
  wireframes: z.array(z.object({ pageId: z.string(), sections: z.array(z.string()) })),
  seo: z.object({
    pages: z.array(
      z.object({
        pageId: z.string(),
        title: z.string().optional(),
        metaDescription: z.string().optional(),
        canonical: z.string().optional(),
        og: z
          .object({
            title: z.string().optional(),
            description: z.string().optional(),
            image: z.string().optional(),
          })
          .default({}),
        twitter: z
          .object({
            card: z.string().optional(),
            title: z.string().optional(),
            description: z.string().optional(),
            image: z.string().optional(),
          })
          .default({}),
        jsonLd: z.string().optional(),
      })
    ),
  }),
  integrations: z.array(
    z.object({
      area: z
        .enum(["forms", "booking", "map", "newsletter", "chat", "payments", "search", "video"])
        .or(z.string()),
      provider: z.string(),
      placement: z.string(),
      notes: z.string().optional(),
    })
  ),
});
```

## UI/Flow Requirements

- 3-pane layout:
  - **Left (Steps):** shows progress and enables navigation across modules.
  - **Center (Canvas):** the active module workspace.
  - **Right (Details):** contextual help, tips, and property editors.
- **Archetype Picker:** cards with short descriptions; selection seeds a default sitemap and starter page types.
- **IA / Card Sort:** drag “topic” chips into groups (SortableJS). Allow renaming groups and promote each to a menu label.
- **IA / Tree:** edit the hierarchical menu; generate slugs and warn for duplicates; toggle breadcrumbs.
- **Content Modeling:** for each page type, add fields (with validation) and mark required fields.
- **Visual Direction:** style tiles (colors, type samples) and element-collage grid for UI snippets; just pixels and notes, no heavy theming engine.
- **Wireframes:** assemble section stencils (hero, features, testimonials, FAQ, pricing, gallery, contact) via drag-to-order.
- **SEO Station:** per page SEO fields (title/meta/canonical), OG/Twitter fields, JSON-LD templates (string), with links out to external preview/validation tools.
- **Integrations Matrix:** pick provider + placement + lightweight config notes.
- **Export:** build the JSON dossier and an HTML summary that includes: chosen archetype, sitemap diagram (Mermaid), page types, content model lists, selected components per page, SEO overview, integrations. Provide “Download JSON”, “Download HTML”, and “Download PDF”.

## Definition of Done (V1)

- `/draft` route renders, all modules accessible, state persisted, export works.
- At least 6 unit tests across modules (shell render, sort behaviour, tree add/remove, schema validation, export function, SEO editor input).
- Type-safe, ESLint/Prettier clean, no TS errors.
- No new unused deps.

## Conventions

- TypeScript strict, Tailwind utility-first; no custom CSS except `globals.css`.
- Small components; colocate module components within `src/modules/<module>/`.
- Commit messages conventional: `feat|fix|chore|refactor: ...`
- Add JSDoc for public helpers in `src/lib`.

## Ignore / Stay Out Of

## Files/Paths to ignore (final)

- node_modules/\*\*
- .next/\*\*
- .git/\*\*
- coverage/\*\*
- public/fonts/\*\*
- docs/archive/\*\*
- Template_archive/\*\*
- .internal/\*\*
- docs/ai-agents/\*\*
- docs/AI_PROMPTING_EXAMPLES.md
- AI_GUIDANCE_OPTIMIZATION_PLAN.md
- REFINEMENT_PLAN_TRACKING.md

- Do not touch billing, auth, analytics, external APIs. No cookies. No server DB.
- Do not refactor unrelated parts of the template.

## Initial Tasks (run in order)

1. Scaffold `/draft` shell (3-pane, sticky header with “Export” disabled).
2. Add `src/lib/schema.ts`, `src/lib/store.ts` (context + reducer + localStorage).
3. Implement Archetype Picker that seeds `project.ia` + starter pageTypes.
4. Implement IA/SortAndGroup + IA/Tree; persist to store; basic slug guard.
5. Implement Content PageTypeEditor with Zod field configs.
6. Implement Visual (style tiles + collage placeholders).
7. Implement Wireframes (section stencils + SortableJS).
8. Implement SEO Station (fields + JSON-LD textarea + “Open validator” link).
9. Implement Export service with JSON + HTML + optional PDF via html2pdf.js.
10. Write tests for 1–2 critical behaviours per area.
