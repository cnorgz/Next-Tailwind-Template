"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Project } from "@/lib/schema";
import { useProjectActions, useProjectState } from "@/lib/store";
import {
  buildUrlArtifacts,
  cloneNav,
  ensureUniqueSlug,
  normalizeNav,
  serializeNav,
  slugifyLabel,
  type NavNode,
} from "./utils";
import { buildSitemapMermaid, renderMermaidDiagram } from "@/lib/mermaid";

const DEFAULT_LABEL = "New Page";

interface NavItemProps {
  node: NavNode;
  path: number[];
  depth: number;
  onLabelChange: (path: number[], value: string) => void;
  onAddChild: (path: number[]) => void;
  onDelete: (path: number[]) => void;
  onMoveUp: (path: number[]) => void;
  onMoveDown: (path: number[]) => void;
  onIndent: (path: number[]) => void;
  onOutdent: (path: number[]) => void;
}

export function NavigationTreeEditor() {
  const { project } = useProjectState();
  const { patchProject } = useProjectActions();

  const navTree = useMemo<NavNode[]>(
    () => normalizeNav((project.ia.primaryNav as Project["ia"]["primaryNav"]) ?? []),
    [project.ia.primaryNav]
  );
  const [warnings, setWarnings] = useState<string[]>([]);
  const mermaidRef = useRef<HTMLDivElement | null>(null);
  const mermaidDiagram = useMemo(() => buildSitemapMermaid(navTree), [navTree]);

  useEffect(() => {
    if (!mermaidRef.current) return;
    renderMermaidDiagram(mermaidRef.current, mermaidDiagram).catch(() => {
      if (mermaidRef.current) {
        mermaidRef.current.innerHTML =
          '<p class="text-sm text-red-600">Could not render sitemap diagram.</p>';
      }
    });
  }, [mermaidDiagram]);

  useEffect(() => {
    const { warnings } = buildUrlArtifacts(navTree);
    setWarnings(warnings);
  }, [navTree]);

  const commitNav = useCallback(
    (updater: (tree: NavNode[]) => NavNode[]) => {
      const nextTree = updater(cloneNav(navTree));
      const normalized = normalizeNav(nextTree);
      const { urlMap, warnings } = buildUrlArtifacts(normalized);
      patchProject({
        ia: {
          ...project.ia,
          primaryNav: serializeNav(normalized),
          urlMap,
        },
      });
      setWarnings(warnings);
    },
    [navTree, patchProject, project.ia]
  );

  const handleLabelChange = (path: number[], value: string) => {
    commitNav(tree => {
      const node = findNode(tree, path);
      if (!node) return tree;
      node.label = value;
      const slugSet = collectSlugs(tree, path);
      const baseSlug = slugifyLabel(value || DEFAULT_LABEL);
      node.slug = ensureUniqueSlug(baseSlug, slugSet);
      return tree;
    });
  };

  const handleAddTopLevel = () => {
    commitNav(tree => {
      const slugSet = collectSlugs(tree);
      tree.push(createNavNode(DEFAULT_LABEL, slugSet));
      return tree;
    });
  };

  const handleAddChild = (path: number[]) => {
    commitNav(tree => {
      const node = findNode(tree, path);
      if (!node) return tree;
      const slugSet = collectSlugs(tree);
      node.children.push(createNavNode("Nested Page", slugSet));
      return tree;
    });
  };

  const handleDelete = (path: number[]) => {
    commitNav(tree => {
      const siblingsInfo = getSiblings(tree, path);
      if (!siblingsInfo) return tree;
      siblingsInfo.siblings.splice(siblingsInfo.index, 1);
      return tree;
    });
  };

  const handleMoveUp = (path: number[]) => {
    commitNav(tree => {
      const siblingsInfo = getSiblings(tree, path);
      if (!siblingsInfo) return tree;
      const { siblings, index } = siblingsInfo;
      if (index <= 0 || index >= siblings.length) return tree;
      const current = siblings[index];
      const previous = siblings[index - 1];
      if (!current || !previous) return tree;
      siblings[index - 1] = current;
      siblings[index] = previous;
      return tree;
    });
  };

  const handleMoveDown = (path: number[]) => {
    commitNav(tree => {
      const siblingsInfo = getSiblings(tree, path);
      if (!siblingsInfo) return tree;
      const { siblings, index } = siblingsInfo;
      if (index < 0 || index >= siblings.length - 1) return tree;
      const current = siblings[index];
      const next = siblings[index + 1];
      if (!current || !next) return tree;
      siblings[index + 1] = current;
      siblings[index] = next;
      return tree;
    });
  };

  const handleIndent = (path: number[]) => {
    if (path.length === 0) return;
    commitNav(tree => {
      const siblingsInfo = getSiblings(tree, path);
      if (!siblingsInfo) return tree;
      const { siblings, index } = siblingsInfo;
      if (index <= 0 || index >= siblings.length) return tree;
      const parentCandidate = siblings[index - 1];
      if (!parentCandidate) {
        return tree;
      }
      const [node] = siblings.splice(index, 1);
      if (!node) {
        return tree;
      }
      parentCandidate.children.push(node);
      return tree;
    });
  };

  const handleOutdent = (path: number[]) => {
    if (path.length <= 1) return;
    commitNav(tree => {
      const siblingsInfo = getSiblings(tree, path);
      if (!siblingsInfo) return tree;
      const parentPath = path.slice(0, -1);
      const parentInfo = getSiblings(tree, parentPath);
      if (!parentInfo) return tree;
      const [node] = siblingsInfo.siblings.splice(siblingsInfo.index, 1);
      if (!node) {
        return tree;
      }
      const { siblings: parentSiblings, index: parentIndex } = parentInfo;
      parentSiblings.splice(parentIndex + 1, 0, node);
      return tree;
    });
  };

  const toggleBreadcrumbs = () => {
    patchProject({
      ia: {
        ...project.ia,
        breadcrumbs: !project.ia.breadcrumbs,
      },
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={handleAddTopLevel}
          className="rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:border-slate-300"
        >
          Add navigation item
        </button>
        <label className="flex items-center gap-2 text-sm text-slate-600">
          <input
            type="checkbox"
            checked={project.ia.breadcrumbs}
            onChange={toggleBreadcrumbs}
            className="h-4 w-4"
          />
          Enable breadcrumbs
        </label>
      </div>

      {warnings.length > 0 && (
        <div className="rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          <p className="font-medium">Warnings</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {warnings.map(message => (
              <li key={message}>{message}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[2fr,1fr]">
        <div className="space-y-3">
          {navTree.length === 0 && (
            <p className="rounded-md border border-dashed border-slate-200 bg-white px-4 py-6 text-sm text-slate-500">
              Promote topic groups or add navigation items to start shaping the sitemap.
            </p>
          )}
          {navTree.map((node, index) => (
            <NavItemEditor
              key={node.id}
              node={node}
              path={[index]}
              depth={0}
              onLabelChange={handleLabelChange}
              onAddChild={handleAddChild}
              onDelete={handleDelete}
              onMoveUp={handleMoveUp}
              onMoveDown={handleMoveDown}
              onIndent={handleIndent}
              onOutdent={handleOutdent}
            />
          ))}
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <h3 className="text-sm font-semibold text-slate-900">Sitemap preview</h3>
          <p className="mt-1 text-xs text-slate-500">
            Mermaid diagram updates as you edit the tree.
          </p>
          <div ref={mermaidRef} className="mt-4 text-sm text-slate-500" />
        </div>
      </div>
    </div>
  );
}

const NavItemEditor: React.FC<NavItemProps> = ({
  node,
  path,
  depth,
  onLabelChange,
  onAddChild,
  onDelete,
  onMoveUp,
  onMoveDown,
  onIndent,
  onOutdent,
}) => {
  const indentation = depth * 16;
  const children = node.children;

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex-1 space-y-2" style={{ paddingLeft: indentation }}>
          <input
            value={node.label}
            onChange={event => onLabelChange(path, event.target.value)}
            className="w-full rounded-md border border-slate-200 px-2 py-1 text-sm"
            placeholder="Navigation label"
          />
          <p className="text-xs text-slate-500">Slug: {node.slug || slugifyLabel(node.label)}</p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          <button
            type="button"
            onClick={() => onMoveUp(path)}
            className="rounded border border-slate-200 px-2 py-1 text-slate-600 hover:border-slate-300"
          >
            Up
          </button>
          <button
            type="button"
            onClick={() => onMoveDown(path)}
            className="rounded border border-slate-200 px-2 py-1 text-slate-600 hover:border-slate-300"
          >
            Down
          </button>
          <button
            type="button"
            onClick={() => onIndent(path)}
            className="rounded border border-slate-200 px-2 py-1 text-slate-600 hover:border-slate-300"
          >
            Indent
          </button>
          <button
            type="button"
            onClick={() => onOutdent(path)}
            className="rounded border border-slate-200 px-2 py-1 text-slate-600 hover:border-slate-300"
          >
            Outdent
          </button>
          <button
            type="button"
            onClick={() => onAddChild(path)}
            className="rounded border border-slate-200 px-2 py-1 text-slate-600 hover:border-slate-300"
          >
            Add child
          </button>
          <button
            type="button"
            onClick={() => onDelete(path)}
            className="rounded border border-red-200 px-2 py-1 text-red-600 hover:bg-red-50"
          >
            Delete
          </button>
        </div>
      </div>

      {children.length > 0 && (
        <div className="mt-3 space-y-2">
          {children.map((child, index) => (
            <NavItemEditor
              key={child.id}
              node={child}
              path={[...path, index]}
              depth={depth + 1}
              onLabelChange={onLabelChange}
              onAddChild={onAddChild}
              onDelete={onDelete}
              onMoveUp={onMoveUp}
              onMoveDown={onMoveDown}
              onIndent={onIndent}
              onOutdent={onOutdent}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const createNavNode = (label: string, taken: Set<string>): NavNode => {
  const baseSlug = slugifyLabel(label);
  const slug = ensureUniqueSlug(baseSlug, taken);
  return {
    id: `nav-${slug}-${Date.now()}`,
    label,
    slug,
    children: [],
  };
};

const collectSlugs = (nodes: NavNode[], excludePath?: number[]): Set<string> => {
  const slugs = new Set<string>();
  const walk = (items: NavNode[], path: number[]) => {
    items.forEach((item, index) => {
      const currentPath = [...path, index];
      if (!excludePath || !pathsEqual(currentPath, excludePath)) {
        if (item.slug) {
          slugs.add(item.slug);
        }
      }
      walk(item.children, currentPath);
    });
  };
  walk(nodes, []);
  return slugs;
};

const findNode = (nodes: NavNode[], path: number[]): NavNode | null => {
  let current: NavNode | null = null;
  let siblings: NavNode[] = nodes;
  for (const index of path) {
    current = siblings[index] ?? null;
    if (!current) {
      return null;
    }
    siblings = current.children;
  }
  return current;
};

const getSiblings = (
  nodes: NavNode[],
  path: number[]
): { siblings: NavNode[]; index: number } | null => {
  if (path.length === 0) return null;
  let siblings: NavNode[] = nodes;
  for (let i = 0; i < path.length - 1; i += 1) {
    const levelIndex = path[i];
    if (typeof levelIndex !== "number" || levelIndex < 0 || levelIndex >= siblings.length) {
      return null;
    }
    const node = siblings[levelIndex];
    if (!node) return null;
    siblings = node.children;
  }
  const index = path[path.length - 1];
  if (typeof index !== "number" || index < 0 || index >= siblings.length) return null;
  return { siblings, index };
};

const pathsEqual = (a: number[], b: number[]) =>
  a.length === b.length && a.every((value, index) => value === b[index]);

export default NavigationTreeEditor;
