"use client";

import type { NavNode } from "@/modules/ia/utils";

let mermaidPromise: Promise<typeof import("mermaid").default> | null = null;

const sanitizeId = (value: string, fallback: string) => {
  const cleaned = value.replace(/[^a-zA-Z0-9]/g, "_");
  return cleaned.length ? cleaned : fallback;
};

const escapeLabel = (value: string) => value.replace(/"/g, '\\"');

export const buildSitemapMermaid = (nodes: NavNode[]): string => {
  const lines = ["flowchart TD"];
  const seen = new Set<string>();

  const walk = (items: NavNode[], parentId?: string) => {
    items.forEach((item, index) => {
      const baseId = sanitizeId(item.id || item.slug || `node_${index}`, `node_${index}`);
      const nodeId = parentId ? `${parentId}_${baseId}` : baseId;
      if (!seen.has(nodeId)) {
        seen.add(nodeId);
        lines.push(`  ${nodeId}["${escapeLabel(item.label || item.slug || "Node")}"]`);
      }
      if (parentId) {
        lines.push(`  ${parentId} --> ${nodeId}`);
      }
      const children = Array.isArray(item.children) ? (item.children as NavNode[]) : [];
      if (children.length) {
        walk(children, nodeId);
      }
    });
  };

  walk(nodes);
  return lines.join("\n");
};

const loadMermaid = async () => {
  if (!mermaidPromise) {
    mermaidPromise = import("mermaid").then(module => {
      const mermaid = module.default;
      mermaid.initialize({ startOnLoad: false, securityLevel: "loose" });
      return mermaid;
    });
  }
  return mermaidPromise;
};

export const renderMermaidDiagram = async (container: HTMLElement, diagram: string) => {
  const mermaid = await loadMermaid();
  try {
    const renderKey = `mermaid-${Date.now()}`;
    const { svg } = await mermaid.render(renderKey, diagram);
    container.innerHTML = svg;
  } catch (error) {
    container.innerHTML = '<p class="text-sm text-red-600">Mermaid failed to render.</p>';
    throw error;
  }
};
