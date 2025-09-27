"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Sortable, { SortableEvent } from "sortablejs";
import clsx from "clsx";
import type { Project } from "@/lib/schema";
import { useProjectActions, useProjectState } from "@/lib/store";
import {
  ensureUniqueSlug,
  slugifyLabel,
  buildUrlArtifacts,
  normalizeNav,
  type NavNode,
} from "./utils";

const defaultTopics = [
  "Home",
  "Services",
  "Pricing",
  "Testimonials",
  "Booking",
  "Gallery",
  "Blog",
  "Team",
  "Location & Hours",
  "FAQ",
  "Contact",
  "Resources",
];

type Group = {
  id: string;
  name: string;
  topics: string[];
};

type SortState = {
  inventory: string[];
  groups: Group[];
};

const STORAGE_GROUP_PREFIX = "group-";

export function SortAndGroup() {
  const { project } = useProjectState();
  const { patchProject } = useProjectActions();
  const [state, setState] = useState<SortState>(() => buildInitialState(project));
  const [status, setStatus] = useState<string | null>(null);

  const inventoryRef = useRef<HTMLUListElement | null>(null);
  const groupContainers = useRef<Map<string, HTMLUListElement>>(new Map());
  const sortables = useRef<Map<string, Sortable>>(new Map());

  const registerGroupContainer = useCallback((id: string, node: HTMLUListElement | null) => {
    if (node) {
      groupContainers.current.set(id, node);
    } else {
      groupContainers.current.delete(id);
    }
  }, []);

  const destroySortables = useCallback(() => {
    sortables.current.forEach(instance => instance.destroy());
    sortables.current.clear();
  }, []);

  const handleSort = useCallback((event: SortableEvent) => {
    const topic = event.item.getAttribute("data-topic");
    const fromId = event.from.getAttribute("data-container-id");
    const toId = event.to.getAttribute("data-container-id");

    if (!topic || !fromId || !toId) {
      return;
    }

    let targetIndex = event.newIndex ?? 0;
    if (fromId === toId && (event.oldIndex ?? 0) < targetIndex) {
      targetIndex -= 1;
    }

    setState(prev => moveTopic(prev, topic, fromId, toId, targetIndex));
    setStatus(null);
  }, []);

  useEffect(() => {
    destroySortables();

    if (inventoryRef.current) {
      sortables.current.set(
        "inventory",
        new Sortable(inventoryRef.current, createSortableConfig("inventory", handleSort))
      );
    }

    state.groups.forEach(group => {
      const node = groupContainers.current.get(group.id);
      if (!node) return;
      sortables.current.set(
        group.id,
        new Sortable(node, createSortableConfig(`group:${group.id}`, handleSort))
      );
    });

    return () => {
      destroySortables();
    };
  }, [state.groups, destroySortables, handleSort]);

  const addGroup = () => {
    setState(prev => {
      const nextIndex = prev.groups.length + 1;
      const newGroup: Group = {
        id: `${STORAGE_GROUP_PREFIX}${Date.now()}-${nextIndex}`,
        name: `Group ${nextIndex}`,
        topics: [],
      };
      return {
        ...prev,
        groups: [...prev.groups, newGroup],
      };
    });
  };

  const renameGroup = (id: string, name: string) => {
    setState(prev => ({
      ...prev,
      groups: prev.groups.map(group => (group.id === id ? { ...group, name } : group)),
    }));
  };

  const removeGroup = (id: string) => {
    setState(prev => {
      const group = prev.groups.find(item => item.id === id);
      const remainingGroups = prev.groups.filter(item => item.id !== id);
      const inventory = group
        ? Array.from(new Set([...prev.inventory, ...group.topics]))
        : prev.inventory;
      return {
        inventory,
        groups: remainingGroups,
      };
    });
    setStatus(null);
  };

  const promoteGroupsToNavigation = () => {
    if (!state.groups.length) {
      setStatus("Create at least one group before promoting.");
      return;
    }

    const slugSet = new Set<string>();
    const navItems: NavNode[] = state.groups.map((group, index) => {
      const label = group.name.trim() || `Group ${index + 1}`;
      const baseSlug = slugifyLabel(label);
      const slug = ensureUniqueSlug(baseSlug, slugSet);
      return {
        id: `${group.id}-nav`,
        label,
        slug,
        children: [],
      };
    });

    const { urlMap, warnings } = buildUrlArtifacts(normalizeNav(navItems));

    patchProject({
      ia: {
        ...project.ia,
        primaryNav: navItems,
        urlMap,
      },
    });

    setStatus(
      warnings.length
        ? `Navigation saved with warnings: ${warnings.join("; ")}`
        : "Navigation updated from groups."
    );
  };

  const inventoryChips = useMemo(
    () =>
      state.inventory.map(topic => (
        <li
          key={topic}
          data-topic={topic}
          className="cursor-grab rounded-full border border-slate-300 bg-white px-3 py-1 text-sm text-slate-700"
        >
          {topic}
        </li>
      )),
    [state.inventory]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={addGroup}
            className="rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:border-slate-300"
          >
            Add group
          </button>
          <button
            type="button"
            onClick={() => setState(buildInitialState(project))}
            className="rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 hover:border-slate-300"
          >
            Reset topics
          </button>
        </div>
        <button
          type="button"
          onClick={promoteGroupsToNavigation}
          className="rounded-md bg-blue-600 px-3 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
          disabled={!state.groups.length}
        >
          Promote groups to menu
        </button>
      </div>

      {status && <p className="rounded-md bg-blue-50 px-3 py-2 text-sm text-blue-700">{status}</p>}

      <div className="grid gap-6 lg:grid-cols-[1fr,2fr]">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <h3 className="text-sm font-semibold text-slate-900">Topic inventory</h3>
          <p className="mt-1 text-xs text-slate-500">
            Drag topics into groups to cluster related pages.
          </p>
          <ul
            ref={inventoryRef}
            data-container-id="inventory"
            className="mt-4 flex flex-wrap gap-2"
          >
            {inventoryChips}
          </ul>
        </div>

        <div className="space-y-4">
          {state.groups.map(group => (
            <section key={group.id} className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div className="flex flex-1 items-center gap-2">
                  <input
                    value={group.name}
                    onChange={event => renameGroup(group.id, event.target.value)}
                    className="w-full rounded-md border border-slate-200 px-2 py-1 text-sm"
                    placeholder="Group name"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => removeGroup(group.id)}
                  className="rounded-md border border-red-200 px-2 py-1 text-xs text-red-600 hover:bg-red-50"
                >
                  Remove
                </button>
              </div>
              <ul
                ref={node => registerGroupContainer(group.id, node)}
                data-container-id={`group:${group.id}`}
                className={clsx(
                  "mt-3 flex flex-wrap gap-2",
                  !group.topics.length &&
                    "rounded-md border border-dashed border-slate-200 p-3 text-xs text-slate-400"
                )}
              >
                {group.topics.length ? (
                  group.topics.map(topic => (
                    <li
                      key={topic}
                      data-topic={topic}
                      className="cursor-grab rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-sm text-blue-700"
                    >
                      {topic}
                    </li>
                  ))
                ) : (
                  <span>Drop topics here</span>
                )}
              </ul>
            </section>
          ))}
          {!state.groups.length && (
            <div className="rounded-xl border border-dashed border-slate-200 bg-white p-4 text-sm text-slate-500">
              Create a group to start clustering topics and shape the navigation blueprint.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const buildInitialState = (project: Project): SortState => {
  const existingNav = project.ia.primaryNav ?? [];
  if (existingNav.length === 0) {
    return {
      inventory: [...defaultTopics],
      groups: [],
    };
  }

  const groups: Group[] = existingNav.map((item, index) => ({
    id: `${STORAGE_GROUP_PREFIX}seed-${index}`,
    name: item.label,
    topics: [],
  }));

  return {
    inventory: [...defaultTopics],
    groups,
  };
};

const createSortableConfig = (containerId: string, onSort: (event: SortableEvent) => void) => ({
  group: "draft-topics",
  animation: 180,
  ghostClass: "opacity-50",
  dragClass: "shadow-md",
  dataIdAttr: "data-topic",
  onEnd: onSort,
  fallbackOnBody: true,
  swapThreshold: 0.65,
});

const moveTopic = (
  prev: SortState,
  topic: string,
  fromId: string,
  toId: string,
  newIndex: number
): SortState => {
  const inventory = [...prev.inventory];
  const groups = prev.groups.map(group => ({ ...group, topics: [...group.topics] }));

  const fromList = resolveList(fromId, inventory, groups);
  const toList = resolveList(toId, inventory, groups);
  if (!fromList || !toList) {
    return prev;
  }

  const currentIndex = fromList.indexOf(topic);
  if (currentIndex !== -1) {
    fromList.splice(currentIndex, 1);
  }

  const boundedIndex = Math.max(0, Math.min(newIndex, toList.length));
  toList.splice(boundedIndex, 0, topic);

  return { inventory, groups };
};

const resolveList = (
  containerId: string,
  inventory: string[],
  groups: Group[]
): string[] | null => {
  if (containerId === "inventory") {
    return inventory;
  }
  if (containerId.startsWith("group:")) {
    const id = containerId.split(":")[1];
    return groups.find(group => group.id === id)?.topics ?? null;
  }
  return null;
};
