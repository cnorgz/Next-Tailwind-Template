import React from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { ArchetypePicker } from "@/modules/archetype/Picker";
import { ProjectProvider, STORAGE_KEY, useProjectState } from "@/lib/store";

describe("M2 – Archetype Picker", () => {
  afterEach(() => {
    window.localStorage.clear();
    jest.useRealTimers();
  });

  it("sets archetype presets, seeds IA + page types, and persists selection", async () => {
    jest.useFakeTimers();
    const setItemSpy = jest.spyOn(Storage.prototype, "setItem");

    function Snapshot() {
      const { project } = useProjectState();
      return (
        <output data-testid="project">
          {JSON.stringify({
            archetype: project.archetype,
            navCount: project.ia.primaryNav.length,
            pageTypeCount: project.pageTypes.length,
          })}
        </output>
      );
    }

    render(
      <ProjectProvider>
        <ArchetypePicker />
        <Snapshot />
      </ProjectProvider>
    );

    fireEvent.click(screen.getByRole("button", { name: /services \+ booking/i }));

    await act(async () => {
      jest.advanceTimersByTime(500);
      jest.runOnlyPendingTimers();
      await Promise.resolve();
    });

    const snapshot = JSON.parse(screen.getByTestId("project").textContent ?? "{}");
    expect(snapshot.archetype).toBe("services_booking");
    expect(snapshot.navCount).toBeGreaterThan(0);
    expect(snapshot.pageTypeCount).toBeGreaterThan(0);
    expect(setItemSpy).toHaveBeenLastCalledWith(
      STORAGE_KEY,
      expect.stringContaining("services_booking")
    );

    setItemSpy.mockRestore();
  });
});
