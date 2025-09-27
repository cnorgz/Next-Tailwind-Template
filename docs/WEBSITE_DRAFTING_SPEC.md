---

# Website Drafting Tool — Product & UX Spec (V1)

## Purpose

Guide a client + designer through drafting a complete website plan: structure, content, visuals, SEO and integrations. Produce a single JSON dossier and an HTML/PDF summary suitable for hand-off.

## User Roles

- Facilitator (designer) driving the session.
- Client (decision maker) participating.

## High-Level Flow

1. **Archetype** → 2) **IA (Card Sort → Tree)** → 3) **Content Modeling** → 4) **Visual Direction** → 5) **Wireframes** → 6) **SEO Station** → 7) **Integrations** → 8) **Export**

## Module Requirements

### 1. Archetype Picker

- Cards: Brochure, Services+Booking, Portfolio, Blog/Editorial, E-commerce (lite), Docs/KB.
- Selecting an archetype **seeds**:
  - Base sitemap (Home, Services, About, Contact, Blog, etc. depending on archetype).
  - Starter page types (e.g., `Service`, `Article`, `Product` (lite), `TeamMember`, `Testimonial`).
- Show short “typical journeys” text per archetype.

### 2. IA — Card Sort

- UI: Left column has an inventory of “topic chips”. Right columns are groups (create/rename/delete).
- Chips are draggable between groups (SortableJS).
- Provide default chips matching SMB scenarios (e.g., “Pricing”, “Booking”, “Testimonials”, “Gallery”, “Location & Hours”, “Team”, “FAQ”, “Blog”, “Contact”).
- Action: “Promote groups to menu” → creates initial primary nav labels and items.

### 3. IA — Tree Builder + URL Map

- Edit labels, nesting (drag up/down/into), and order.
- Generate slugs; warn on duplicates and >60-char paths.
- Toggle “breadcrumbs on/off”.
- Show **Mermaid** preview of sitemap:
  - Type: `flowchart TD` with nodes for each nav item.
  - Helper turns the internal tree into Mermaid text and renders it.

### 4. Content Modeling

- Page types list (add/edit/remove).
- For each type:
  - Define fields: key + kind (`text`, `rich`, `image`, `media`, `number`, `bool`, `select`, `list`, `date`), `required` boolean.
  - Define SEO defaults (title pattern, meta desc pattern, canonical).
  - Optional `structuredData` sample JSON-LD string.
- Reusable content types (e.g., `Testimonial`, `FAQItem`) aggregated here.

### 5. Visual Direction

- **Style Tiles**:
  - Palette (add hex badges), font picks (string names), sample buttons/chips, headline/body samples.
- **Element Collage**:
  - Grid where user drops snippets: hero strip mock, feature card, CTA, testimonial block, form slice, etc. Purely visual placeholders + note fields.

### 6. Wireframes

- Section stencil library: hero, features grid, services grid, testimonials, pricing, FAQ, gallery, map/contact, newsletter signup.
- For a given page, drag to order sections and save as a “wireframe recipe”.
- Export a PNG/SVG screenshot is out-of-scope; store the recipe only.

### 7. SEO Station

- Per page:
  - Title input (counter to ~55–65 char guidance).
  - Meta description (counter to ~150–160 char guidance).
  - Canonical URL (optional).
  - OG/Twitter: title, description, image URL, card “summary_large_image”.
  - JSON-LD raw textarea; template dropdown (Organization, LocalBusiness, Article, FAQ, BreadcrumbList).
- Provide “Open external preview/validation” links (SERP preview, Meta tag preview, Rich Results Test).

### 8. Integrations

- Matrix with rows (area) and columns (provider, placement, notes).
- Areas: forms, booking, map, newsletter, chat, payments, search, video.
- Providers are text fields (no SDK wiring in V1).

### 9. Export

- Build a single `project.json` matching `zProject`.
- Build `summary.html` string including:
  - Header block (project name, date).
  - Archetype chosen and short rationale.
  - Mermaid sitemap section.
  - IA table (labels + URL paths).
  - Page types with field lists.
  - Visual section: palette hex list, fonts, tone scales, list of references (filenames/URLs).
  - Wireframe recipes per page.
  - SEO per page (title/meta/OG/Twitter/has-JSONLD).
  - Integrations matrix.
- Buttons:
  - **Download JSON** → FileSaver.
  - **Download HTML** → FileSaver.
  - **Download PDF** → call html2pdf.js on the HTML summary.

## Persistence / Import

- Auto-save to localStorage on change (debounced).
- Import button to load a `.json` adhering to `zProject`.

## Error States

- Slug duplicate → inline warning and cannot export until resolved.
- Missing `meta.name` → show toast and highlight Project Name input (in a small header form).
- Zod parse failures on import → report key and path.

## Non-Goals

- No CMS, no headless setup, no server APIs.
- No live user testing integrations (we only link out).

## Telemetry

- None.
