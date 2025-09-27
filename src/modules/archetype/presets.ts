import type { Project } from "@/lib/schema";

export interface ArchetypePreset {
  id: Project["archetype"];
  title: string;
  tagline: string;
  description: string;
  ia: Project["ia"];
  pageTypes: Project["pageTypes"];
  reusableTypes: Project["content"]["reusableTypes"];
}

const emptyChildren: [] = [];

const createPageType = (
  config: Omit<Project["pageTypes"][number], "social">
): Project["pageTypes"][number] => ({
  ...config,
  social: { og: {}, twitter: {} },
});

export const archetypePresets: ArchetypePreset[] = [
  {
    id: "brochure",
    title: "Brochure",
    tagline: "Showcase services and brand story with a clear contact path.",
    description:
      "Ideal for professional services and local businesses that need a polished digital presence with testimonials and team highlights.",
    ia: {
      primaryNav: [
        { id: "home", label: "Home", slug: "home", children: emptyChildren },
        { id: "services", label: "Services", slug: "services", children: emptyChildren },
        { id: "about", label: "About", slug: "about", children: emptyChildren },
        {
          id: "testimonials",
          label: "Testimonials",
          slug: "testimonials",
          children: emptyChildren,
        },
        { id: "contact", label: "Contact", slug: "contact", children: emptyChildren },
      ],
      footerNav: [
        { id: "privacy", label: "Privacy", slug: "privacy", children: emptyChildren },
        { id: "terms", label: "Terms", slug: "terms", children: emptyChildren },
      ],
      urlMap: [
        { id: "home", path: "/", parentId: null },
        { id: "services", path: "/services", parentId: null },
        { id: "service-detail", path: "/services/detail", parentId: "services" },
        { id: "about", path: "/about", parentId: null },
        { id: "testimonials", path: "/testimonials", parentId: null },
        { id: "contact", path: "/contact", parentId: null },
      ],
      breadcrumbs: false,
    },
    pageTypes: [
      createPageType({
        type: "Service",
        fields: [
          { key: "title", kind: "text", required: true },
          { key: "summary", kind: "rich", required: true },
          { key: "heroImage", kind: "image", required: false },
          { key: "ctaLabel", kind: "text", required: false },
          { key: "ctaTarget", kind: "text", required: false },
        ],
        seo: {
          titlePattern: "{{service.title}} | {{project.meta.name}}",
          metaDescriptionPattern: "Explore {{service.title}} services from {{project.meta.name}}.",
        },
      }),
      createPageType({
        type: "TeamMember",
        fields: [
          { key: "name", kind: "text", required: true },
          { key: "role", kind: "text", required: true },
          { key: "bio", kind: "rich", required: false },
          { key: "photo", kind: "image", required: false },
        ],
        seo: {},
      }),
      createPageType({
        type: "TestimonialPage",
        fields: [
          { key: "intro", kind: "rich", required: false },
          { key: "highlights", kind: "list", required: false },
        ],
        seo: {},
      }),
    ],
    reusableTypes: [
      {
        type: "Testimonial",
        fields: [
          { key: "quote", kind: "rich", required: true },
          { key: "authorName", kind: "text", required: true },
          { key: "authorTitle", kind: "text", required: false },
          { key: "avatar", kind: "image", required: false },
        ],
      },
    ],
  },
  {
    id: "services_booking",
    title: "Services + Booking",
    tagline: "Drive appointment conversions with clear service menus and scheduling.",
    description:
      "Great for salons, clinics, coaching, and any service with on-site or virtual bookings needing a frictionless flow.",
    ia: {
      primaryNav: [
        { id: "home", label: "Home", slug: "home", children: emptyChildren },
        { id: "services", label: "Services", slug: "services", children: emptyChildren },
        { id: "booking", label: "Booking", slug: "booking", children: emptyChildren },
        { id: "faq", label: "FAQ", slug: "faq", children: emptyChildren },
        { id: "contact", label: "Contact", slug: "contact", children: emptyChildren },
      ],
      footerNav: [
        { id: "policies", label: "Policies", slug: "policies", children: emptyChildren },
        { id: "support", label: "Support", slug: "support", children: emptyChildren },
      ],
      urlMap: [
        { id: "home", path: "/", parentId: null },
        { id: "services", path: "/services", parentId: null },
        { id: "booking", path: "/booking", parentId: null },
        { id: "faq", path: "/faq", parentId: null },
        { id: "contact", path: "/contact", parentId: null },
      ],
      breadcrumbs: true,
    },
    pageTypes: [
      createPageType({
        type: "Service",
        fields: [
          { key: "title", kind: "text", required: true },
          { key: "duration", kind: "text", required: true },
          { key: "price", kind: "number", required: false },
          { key: "description", kind: "rich", required: true },
        ],
        seo: {
          titlePattern: "{{service.title}} | Book now",
          metaDescriptionPattern: "Reserve {{service.title}} in minutes.",
        },
      }),
      createPageType({
        type: "BookingPage",
        fields: [
          { key: "heroTitle", kind: "text", required: true },
          { key: "heroCopy", kind: "rich", required: true },
          { key: "bookingWidget", kind: "media", required: true },
        ],
        seo: {
          titlePattern: "Book an appointment | {{project.meta.name}}",
        },
      }),
      createPageType({
        type: "FAQ",
        fields: [
          { key: "intro", kind: "rich", required: false },
          { key: "items", kind: "list", required: true },
        ],
        seo: {},
      }),
    ],
    reusableTypes: [
      {
        type: "FAQItem",
        fields: [
          { key: "question", kind: "text", required: true },
          { key: "answer", kind: "rich", required: true },
        ],
      },
      {
        type: "Testimonial",
        fields: [
          { key: "quote", kind: "rich", required: true },
          { key: "author", kind: "text", required: true },
        ],
      },
    ],
  },
  {
    id: "portfolio",
    title: "Portfolio",
    tagline: "Highlight case studies, process, and client outcomes.",
    description:
      "Crafted for creatives, agencies, and studios that need to show depth of work and the team behind it.",
    ia: {
      primaryNav: [
        { id: "home", label: "Home", slug: "home", children: emptyChildren },
        { id: "work", label: "Work", slug: "work", children: emptyChildren },
        { id: "services", label: "Services", slug: "services", children: emptyChildren },
        { id: "about", label: "About", slug: "about", children: emptyChildren },
        { id: "contact", label: "Contact", slug: "contact", children: emptyChildren },
      ],
      footerNav: [
        { id: "newsletter", label: "Newsletter", slug: "newsletter", children: emptyChildren },
        { id: "behance", label: "Behance", slug: "behance", children: emptyChildren },
      ],
      urlMap: [
        { id: "home", path: "/", parentId: null },
        { id: "work", path: "/work", parentId: null },
        { id: "case-study", path: "/work/case-study", parentId: "work" },
        { id: "services", path: "/services", parentId: null },
        { id: "about", path: "/about", parentId: null },
        { id: "contact", path: "/contact", parentId: null },
      ],
      breadcrumbs: true,
    },
    pageTypes: [
      createPageType({
        type: "Project",
        fields: [
          { key: "title", kind: "text", required: true },
          { key: "summary", kind: "rich", required: true },
          { key: "heroImage", kind: "image", required: false },
          { key: "gallery", kind: "list", required: false },
          { key: "services", kind: "list", required: false },
        ],
        seo: {
          titlePattern: "{{project.title}} Case Study",
          metaDescriptionPattern: "Discover how {{project.meta.name}} delivered {{project.title}}.",
        },
      }),
      createPageType({
        type: "Article",
        fields: [
          { key: "title", kind: "text", required: true },
          { key: "excerpt", kind: "rich", required: true },
          { key: "body", kind: "rich", required: true },
          { key: "coverImage", kind: "image", required: false },
        ],
        seo: {},
      }),
      createPageType({
        type: "Service",
        fields: [
          { key: "title", kind: "text", required: true },
          { key: "description", kind: "rich", required: true },
          { key: "deliverables", kind: "list", required: false },
        ],
        seo: {},
      }),
    ],
    reusableTypes: [
      {
        type: "Client",
        fields: [
          { key: "name", kind: "text", required: true },
          { key: "logo", kind: "image", required: false },
          { key: "sector", kind: "text", required: false },
        ],
      },
    ],
  },
  {
    id: "blog",
    title: "Blog / Editorial",
    tagline: "Publish articles, categories, and newsletters with ease.",
    description:
      "Best for publications and company blogs needing author bios, topic hubs, and subscription CTAs.",
    ia: {
      primaryNav: [
        { id: "home", label: "Home", slug: "home", children: emptyChildren },
        { id: "articles", label: "Articles", slug: "articles", children: emptyChildren },
        { id: "topics", label: "Topics", slug: "topics", children: emptyChildren },
        { id: "about", label: "About", slug: "about", children: emptyChildren },
        { id: "newsletter", label: "Newsletter", slug: "newsletter", children: emptyChildren },
      ],
      footerNav: [
        { id: "rss", label: "RSS", slug: "rss", children: emptyChildren },
        { id: "advertise", label: "Advertise", slug: "advertise", children: emptyChildren },
      ],
      urlMap: [
        { id: "home", path: "/", parentId: null },
        { id: "articles", path: "/articles", parentId: null },
        { id: "article", path: "/articles/sample", parentId: "articles" },
        { id: "topics", path: "/topics", parentId: null },
        { id: "about", path: "/about", parentId: null },
        { id: "newsletter", path: "/newsletter", parentId: null },
      ],
      breadcrumbs: true,
    },
    pageTypes: [
      createPageType({
        type: "Article",
        fields: [
          { key: "title", kind: "text", required: true },
          { key: "excerpt", kind: "rich", required: true },
          { key: "body", kind: "rich", required: true },
          { key: "coverImage", kind: "image", required: false },
          { key: "tags", kind: "list", required: false },
        ],
        seo: {
          titlePattern: "{{article.title}} | {{project.meta.name}}",
        },
      }),
      createPageType({
        type: "Topic",
        fields: [
          { key: "title", kind: "text", required: true },
          { key: "description", kind: "rich", required: false },
          { key: "featuredArticles", kind: "list", required: false },
        ],
        seo: {},
      }),
      createPageType({
        type: "Author",
        fields: [
          { key: "name", kind: "text", required: true },
          { key: "bio", kind: "rich", required: true },
          { key: "avatar", kind: "image", required: false },
          { key: "socialLinks", kind: "list", required: false },
        ],
        seo: {},
      }),
    ],
    reusableTypes: [
      {
        type: "NewsletterCTA",
        fields: [
          { key: "headline", kind: "text", required: true },
          { key: "body", kind: "rich", required: false },
          { key: "buttonLabel", kind: "text", required: true },
        ],
      },
    ],
  },
  {
    id: "ecommerce_lite",
    title: "E-commerce (Lite)",
    tagline: "Showcase products and lightweight checkout integrations.",
    description:
      "Perfect for small catalogs, pre-orders, or digital products that pair storefront storytelling with simple purchase flows.",
    ia: {
      primaryNav: [
        { id: "home", label: "Home", slug: "home", children: emptyChildren },
        { id: "shop", label: "Shop", slug: "shop", children: emptyChildren },
        { id: "collections", label: "Collections", slug: "collections", children: emptyChildren },
        { id: "about", label: "Our Story", slug: "about", children: emptyChildren },
        { id: "cart", label: "Cart", slug: "cart", children: emptyChildren },
      ],
      footerNav: [
        { id: "shipping", label: "Shipping", slug: "shipping", children: emptyChildren },
        { id: "returns", label: "Returns", slug: "returns", children: emptyChildren },
      ],
      urlMap: [
        { id: "home", path: "/", parentId: null },
        { id: "shop", path: "/shop", parentId: null },
        { id: "product", path: "/shop/product", parentId: "shop" },
        { id: "collections", path: "/collections", parentId: null },
        { id: "collection", path: "/collections/collection", parentId: "collections" },
        { id: "about", path: "/about", parentId: null },
        { id: "cart", path: "/cart", parentId: null },
      ],
      breadcrumbs: true,
    },
    pageTypes: [
      createPageType({
        type: "Product",
        fields: [
          { key: "name", kind: "text", required: true },
          { key: "price", kind: "number", required: true },
          { key: "sku", kind: "text", required: false },
          { key: "description", kind: "rich", required: true },
          { key: "gallery", kind: "list", required: false },
        ],
        seo: {
          titlePattern: "Buy {{product.name}} | {{project.meta.name}}",
          metaDescriptionPattern: "Discover {{product.name}} and add to cart today.",
        },
      }),
      createPageType({
        type: "Collection",
        fields: [
          { key: "title", kind: "text", required: true },
          { key: "heroImage", kind: "image", required: false },
          { key: "intro", kind: "rich", required: false },
          { key: "featuredProducts", kind: "list", required: false },
        ],
        seo: {},
      }),
      createPageType({
        type: "Story",
        fields: [
          { key: "headline", kind: "text", required: true },
          { key: "body", kind: "rich", required: true },
          { key: "video", kind: "media", required: false },
        ],
        seo: {},
      }),
    ],
    reusableTypes: [
      {
        type: "ProductFeature",
        fields: [
          { key: "title", kind: "text", required: true },
          { key: "description", kind: "rich", required: true },
          { key: "icon", kind: "image", required: false },
        ],
      },
    ],
  },
  {
    id: "docs_kb",
    title: "Docs / Knowledge Base",
    tagline: "Structure product documentation with clear navigation and search.",
    description:
      "Designed for SaaS platforms and APIs that require quick start guides, changelogs, and developer references.",
    ia: {
      primaryNav: [
        { id: "docs", label: "Docs", slug: "docs", children: emptyChildren },
        { id: "guides", label: "Guides", slug: "guides", children: emptyChildren },
        { id: "api", label: "API", slug: "api", children: emptyChildren },
        { id: "pricing", label: "Pricing", slug: "pricing", children: emptyChildren },
        { id: "support", label: "Support", slug: "support", children: emptyChildren },
      ],
      footerNav: [
        { id: "status", label: "Status", slug: "status", children: emptyChildren },
        { id: "changelog", label: "Changelog", slug: "changelog", children: emptyChildren },
      ],
      urlMap: [
        { id: "docs", path: "/docs", parentId: null },
        { id: "doc-article", path: "/docs/get-started", parentId: "docs" },
        { id: "guides", path: "/guides", parentId: null },
        { id: "api", path: "/api", parentId: null },
        { id: "pricing", path: "/pricing", parentId: null },
        { id: "support", path: "/support", parentId: null },
      ],
      breadcrumbs: true,
    },
    pageTypes: [
      createPageType({
        type: "DocPage",
        fields: [
          { key: "title", kind: "text", required: true },
          { key: "summary", kind: "rich", required: false },
          { key: "body", kind: "rich", required: true },
          { key: "toc", kind: "list", required: false },
        ],
        seo: {
          titlePattern: "{{doc.title}} | Docs",
        },
      }),
      createPageType({
        type: "Guide",
        fields: [
          { key: "title", kind: "text", required: true },
          { key: "overview", kind: "rich", required: true },
          { key: "steps", kind: "list", required: true },
        ],
        seo: {},
      }),
      createPageType({
        type: "ReleaseNote",
        fields: [
          { key: "title", kind: "text", required: true },
          { key: "publishedOn", kind: "date", required: true },
          { key: "changes", kind: "list", required: true },
        ],
        seo: {},
      }),
    ],
    reusableTypes: [
      {
        type: "FAQItem",
        fields: [
          { key: "question", kind: "text", required: true },
          { key: "answer", kind: "rich", required: true },
        ],
      },
    ],
  },
];
