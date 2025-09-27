"use client";

import React from "react";
import clsx from "clsx";
import { useProjectActions, useProjectState } from "@/lib/store";
import { archetypePresets } from "./presets";

const formatDate = (iso: string) => new Date(iso).toLocaleString();

export function ArchetypePicker() {
  const {
    project: { archetype, meta },
  } = useProjectState();
  const { patchProject } = useProjectActions();

  const handleSelect = (presetId: (typeof archetypePresets)[number]["id"]) => {
    const preset = archetypePresets.find(item => item.id === presetId);
    if (!preset) return;

    const now = new Date().toISOString();
    patchProject({
      archetype: preset.id,
      ia: clonePresetSection(preset.ia),
      pageTypes: clonePresetSection(preset.pageTypes),
      content: { reusableTypes: clonePresetSection(preset.reusableTypes) },
      meta: { updatedAt: now },
    });
  };

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {archetypePresets.map(preset => {
        const isActive = preset.id === archetype;
        return (
          <button
            key={preset.id}
            type="button"
            onClick={() => handleSelect(preset.id)}
            aria-pressed={isActive}
            className={clsx(
              "h-full rounded-xl border p-5 text-left transition-colors",
              isActive
                ? "border-blue-500 bg-blue-50 shadow-sm"
                : "border-slate-200 bg-white hover:border-blue-300 hover:bg-blue-50"
            )}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">{preset.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{preset.tagline}</p>
              </div>
              {isActive && (
                <span className="rounded-full bg-blue-500 px-2 py-0.5 text-xs font-medium text-white">
                  Selected
                </span>
              )}
            </div>
            <p className="mt-3 text-sm text-slate-500">{preset.description}</p>
            <div className="mt-4 space-y-1 text-xs text-slate-500">
              <p>
                <strong>Navigation:</strong> {preset.ia.primaryNav.length} primary links · footer{" "}
                {preset.ia.footerNav.length}
              </p>
              <p>
                <strong>Page types:</strong> {preset.pageTypes.map(type => type.type).join(", ")}
              </p>
              <p>
                <strong>Reusable:</strong> {preset.reusableTypes.map(type => type.type).join(", ")}
              </p>
            </div>
          </button>
        );
      })}
      <div className="md:col-span-2 rounded-xl border border-dashed border-slate-300 bg-white p-4 text-sm text-slate-500">
        <p>
          Last updated:{" "}
          <span className="font-medium text-slate-700">{formatDate(meta.updatedAt)}</span>
        </p>
        <p className="mt-1">
          Selecting a preset will seed navigation, page types, and reusable content models.
        </p>
      </div>
    </div>
  );
}

function clonePresetSection<T>(value: T): T {
  if (typeof structuredClone === "function") {
    return structuredClone(value);
  }
  return JSON.parse(JSON.stringify(value));
}

export default ArchetypePicker;
