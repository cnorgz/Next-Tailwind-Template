"use client";

import React, { useMemo, useState } from "react";
import clsx from "clsx";
import { draftSteps, type DraftStep, type StepId } from "./steps";
import { ProjectProvider } from "@/lib/store";
import { ArchetypePicker } from "@/modules/archetype/Picker";
import { SortAndGroup } from "@/modules/ia/SortAndGroup";
import NavigationTreeEditor from "@/modules/ia/Tree";

const helpCopy: Record<StepId, string> = {
  archetype: "Select a website archetype to seed the sitemap, page types, and reusable content.",
  ia: "Group topics, promote them into navigation, and refine the sitemap tree.",
  content: "Define page type fields and reusable content structures for the build.",
  visual: "Capture palette, typography, and collage notes to guide the design direction.",
  wireframes: "Assemble section stencils into page-level wireframe recipes.",
  seo: "Plan metadata, social previews, and JSON-LD strategies per page.",
  integrations: "Track required integrations, providers, and placements across the experience.",
  export: "Review the dossier, generate JSON & HTML summaries, and hand off the draft.",
};

const StepPlaceholder = ({ step }: { step: DraftStep }) => (
  <section className="flex h-full flex-col rounded-lg border border-dashed border-gray-200 bg-white p-6 shadow-sm">
    <h2 className="text-xl font-semibold text-gray-900">{step.label}</h2>
    <p className="mt-2 text-sm text-gray-600">{step.description}</p>
    <p className="mt-6 text-sm text-gray-500">
      Detailed tooling for this step will be implemented in subsequent milestones.
    </p>
  </section>
);

const StepsNavigation = ({
  activeStepId,
  onSelect,
}: {
  activeStepId: StepId;
  onSelect: (id: StepId) => void;
}) => (
  <nav aria-label="Draft steps" className="space-y-2">
    {draftSteps.map(step => (
      <button
        key={step.id}
        type="button"
        onClick={() => onSelect(step.id)}
        className={clsx(
          "w-full rounded-md border px-3 py-2 text-left text-sm transition-colors",
          activeStepId === step.id
            ? "border-blue-500 bg-blue-50 font-medium text-blue-700"
            : "border-transparent bg-transparent text-gray-600 hover:border-gray-200 hover:bg-gray-50"
        )}
        aria-current={activeStepId === step.id ? "step" : undefined}
      >
        <span className="block text-sm font-semibold text-gray-900">{step.label}</span>
        <span className="mt-1 block text-xs text-gray-500">{step.description}</span>
      </button>
    ))}
  </nav>
);

const StepHelpPanel = ({ activeStepId }: { activeStepId: StepId }) => (
  <aside
    aria-label="Step details"
    className="h-full rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
  >
    <h2 className="text-lg font-semibold text-gray-900">Need a hint?</h2>
    <p className="mt-3 text-sm text-gray-600">{helpCopy[activeStepId]}</p>
  </aside>
);

function DraftPageInner() {
  const [activeStepId, setActiveStepId] = useState<StepId>(draftSteps[0]!.id);
  const [iaView, setIaView] = useState<"group" | "tree">("group");
  const activeStep = useMemo<DraftStep>(() => {
    return draftSteps.find(step => step.id === activeStepId) ?? draftSteps[0]!;
  }, [activeStepId]);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">Website Drafting Tool</h1>
            <p className="text-sm text-slate-600">
              Collaboratively shape the project from archetype to export.
            </p>
          </div>
          <button
            type="button"
            className="rounded-md bg-slate-200 px-4 py-2 text-sm font-medium text-slate-500"
            disabled
            aria-disabled="true"
          >
            Export (coming soon)
          </button>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-6xl flex-1 gap-6 px-6 py-8">
        <div className="w-64 shrink-0">
          <StepsNavigation activeStepId={activeStepId} onSelect={setActiveStepId} />
        </div>
        <main className="flex-1" aria-label="Draft workspace">
          {activeStep.id === "archetype" ? (
            <ArchetypePicker />
          ) : activeStep.id === "ia" ? (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setIaView("group")}
                  className={clsx(
                    "rounded-md border px-3 py-2 text-sm font-medium",
                    iaView === "group"
                      ? "border-blue-500 bg-blue-50 text-blue-700"
                      : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                  )}
                >
                  Card sort
                </button>
                <button
                  type="button"
                  onClick={() => setIaView("tree")}
                  className={clsx(
                    "rounded-md border px-3 py-2 text-sm font-medium",
                    iaView === "tree"
                      ? "border-blue-500 bg-blue-50 text-blue-700"
                      : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                  )}
                >
                  Navigation tree
                </button>
              </div>
              {iaView === "group" ? <SortAndGroup /> : <NavigationTreeEditor />}
            </div>
          ) : (
            <StepPlaceholder step={activeStep} />
          )}
        </main>
        <div className="w-72 shrink-0">
          <StepHelpPanel activeStepId={activeStepId} />
        </div>
      </div>
    </div>
  );
}

export default function DraftPage() {
  return (
    <ProjectProvider>
      <DraftPageInner />
    </ProjectProvider>
  );
}
