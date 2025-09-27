import type { Project } from "@/lib/schema";

type NavInput = Project["ia"]["primaryNav"][number] | NavNode;

export type NavNode = Omit<Project["ia"]["primaryNav"][number], "children"> & {
  children: NavNode[];
};

export const slugifyLabel = (value: string) => {
  return (
    value
      .toLowerCase()
      .trim()
      .replace(/&/g, "and")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "page"
  );
};

export const ensureUniqueSlug = (baseSlug: string, taken: Set<string>) => {
  let candidate = baseSlug;
  let counter = 2;
  while (taken.has(candidate)) {
    candidate = `${baseSlug}-${counter}`.slice(0, 60);
    counter += 1;
  }
  taken.add(candidate);
  return candidate;
};

export const normalizeNav = (nodes: NavInput[]): NavNode[] =>
  nodes.map(node => ({
    ...node,
    children: normalizeNavChildren((node as NavNode).children),
  }));

const normalizeNavChildren = (children: unknown): NavNode[] => {
  if (!Array.isArray(children)) {
    return [];
  }
  return (children as NavInput[]).map(child => ({
    ...child,
    children: normalizeNavChildren((child as NavNode).children),
  }));
};

export const cloneNav = (nodes: NavNode[]): NavNode[] =>
  nodes.map(node => ({
    ...node,
    children: cloneNav(node.children),
  }));

export const serializeNav = (nodes: NavNode[]): Project["ia"]["primaryNav"] =>
  nodes.map(node => ({
    ...node,
    children: serializeNav(node.children),
  }));

export const buildUrlArtifacts = (
  nodes: NavNode[]
): { urlMap: Project["ia"]["urlMap"]; warnings: string[] } => {
  const warnings = new Set<string>();
  const slugCounts = new Map<string, number>();
  const urlMap: Project["ia"]["urlMap"] = [];

  const traverse = (items: NavNode[], parentId: string | null, parentPath: string) => {
    items.forEach(item => {
      const slug = item.slug || slugifyLabel(item.label);
      const count = (slugCounts.get(slug) ?? 0) + 1;
      slugCounts.set(slug, count);
      if (count > 1) {
        warnings.add(`Duplicate slug detected: ${slug}`);
      }

      const path = resolvePath(parentPath, slug);
      if (path.length > 60) {
        warnings.add(`Path exceeds 60 characters: ${path}`);
      }

      urlMap.push({ id: item.id, path, parentId });
      traverse(item.children, item.id, path);
    });
  };

  traverse(nodes, null, "");

  return { urlMap, warnings: Array.from(warnings) };
};

const resolvePath = (parentPath: string, slug: string) => {
  const sanitizedParent = parentPath === "/" ? "" : parentPath;
  if (!sanitizedParent) {
    return slug === "home" ? "/" : `/${slug}`;
  }
  const trimmedParent =
    sanitizedParent.endsWith("/") && sanitizedParent !== "/"
      ? sanitizedParent.slice(0, -1)
      : sanitizedParent;
  return `${trimmedParent}/${slug}`;
};
