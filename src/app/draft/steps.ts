export type StepId =
  | "archetype"
  | "ia"
  | "content"
  | "visual"
  | "wireframes"
  | "seo"
  | "integrations"
  | "export";

export interface DraftStep {
  id: StepId;
  label: string;
  description: string;
}

export const draftSteps: DraftStep[] = [
  {
    id: "archetype",
    label: "Archetype",
    description: "Pick a site archetype to seed defaults.",
  },
  {
    id: "ia",
    label: "Information Architecture",
    description: "Sort topics and shape navigation.",
  },
  {
    id: "content",
    label: "Content Modeling",
    description: "Define page and reusable content types.",
  },
  {
    id: "visual",
    label: "Visual Direction",
    description: "Capture palette, typography, and collage notes.",
  },
  {
    id: "wireframes",
    label: "Wireframes",
    description: "Assemble section stencils per page.",
  },
  {
    id: "seo",
    label: "SEO",
    description: "Plan metadata, social previews, and JSON-LD.",
  },
  {
    id: "integrations",
    label: "Integrations",
    description: "Track providers for forms, booking, and more.",
  },
  {
    id: "export",
    label: "Export",
    description: "Produce JSON and HTML summaries.",
  },
];
