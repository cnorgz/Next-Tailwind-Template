import React from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import DraftPage from "@/app/draft/page";
import {
  STORAGE_KEY,
  createDefaultProject,
  useProjectDispatch,
  ProjectProvider,
} from "@/lib/store";
import { zProject } from "@/lib/schema";

describe("M1 – Shell and Store", () => {
  afterEach(() => {
    window.localStorage.clear();
    jest.useRealTimers();
  });

  it("renders the three-pane drafting shell with disabled export", () => {
    render(<DraftPage />);

    expect(screen.getByRole("navigation", { name: /draft steps/i })).toBeInTheDocument();
    expect(screen.getByRole("main", { name: /draft workspace/i })).toBeInTheDocument();
    expect(screen.getByRole("complementary", { name: /step details/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /export \(coming soon\)/i })).toBeDisabled();
  });

  it("exposes a zProject-compliant default project", () => {
    expect(() => zProject.parse(createDefaultProject())).not.toThrow();
  });

  it("persists project patches to localStorage with debounce", async () => {
    jest.useFakeTimers();
    const setItemSpy = jest.spyOn(Storage.prototype, "setItem");

    function PatchProjectButton() {
      const dispatch = useProjectDispatch();
      const handleClick = () =>
        dispatch({ type: "patchProject", payload: { meta: { name: "Updated" } } });
      return (
        <button type="button" onClick={handleClick}>
          Patch
        </button>
      );
    }

    render(
      <ProjectProvider>
        <PatchProjectButton />
      </ProjectProvider>
    );

    fireEvent.click(screen.getByRole("button", { name: /patch/i }));

    await act(async () => {
      jest.advanceTimersByTime(500);
      jest.runOnlyPendingTimers();
      await Promise.resolve();
    });

    expect(setItemSpy).toHaveBeenLastCalledWith(STORAGE_KEY, expect.stringContaining("Updated"));

    setItemSpy.mockRestore();
  });
});
