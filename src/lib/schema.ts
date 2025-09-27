import { z } from "zod";

/**
 * Canonical project schema shared across drafting modules.
 */
export const zProject = z.object({
  meta: z.object({
    name: z.string().min(1),
    createdAt: z.string(),
    updatedAt: z.string(),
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
    references: z.array(z.string()).default([]),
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

export type Project = z.infer<typeof zProject>;
