import React from "react";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import "@testing-library/jest-dom";
import { SortAndGroup } from "@/modules/ia/SortAndGroup";
import { ProjectProvider } from "@/lib/store";
import { buildSitemapMermaid } from "@/lib/mermaid";
import { buildUrlArtifacts, normalizeNav, type NavNode } from "@/modules/ia/utils";
import SortableMock from "sortablejs";
import type { SortableEvent } from "sortablejs";

type MockSortableOptions = {
  onEnd: (event: SortableEvent) => void;
};

interface MockSortableInstance {
  element: HTMLElement;
  options: MockSortableOptions;
  destroy(): void;
}

interface SortableGlobal extends Record<string, unknown> {
  __sortable_instances__?: MockSortableInstance[];
}

jest.mock("sortablejs", () => {
  const sortableGlobal = globalThis as SortableGlobal;
  const instances: MockSortableInstance[] = sortableGlobal.__sortable_instances__ ?? [];
  sortableGlobal.__sortable_instances__ = instances;
  class MockSortable {
    element: HTMLElement;
    options: MockSortableOptions;
    constructor(element: HTMLElement, options: MockSortableOptions) {
      this.element = element;
      this.options = options;
      instances.push(this);
    }
    destroy() {
      // noop
    }
  }
  (MockSortable as unknown as { __instances: MockSortableInstance[] }).__instances = instances;
  return { __esModule: true, default: MockSortable };
});

describe("M3 – IA tools", () => {
  beforeEach(() => {
    const sortableModule = SortableMock as unknown as {
      __instances: MockSortableInstance[];
    };
    sortableModule.__instances.length = 0;
    window.localStorage.clear();
  });

  it("moves topics between groups via Sortable callbacks", () => {
    const Wrapper = () => (
      <ProjectProvider>
        <SortAndGroup />
      </ProjectProvider>
    );

    render(<Wrapper />);

    fireEvent.click(screen.getByRole("button", { name: /add group/i }));

    const groupList = screen
      .getByText(/drop topics here/i)
      .closest("ul") as HTMLUListElement | null;
    if (!groupList) {
      throw new Error("Expected group list to exist");
    }
    const containerId = groupList.getAttribute("data-container-id")!;

    const sortableModule = SortableMock as unknown as {
      __instances: MockSortableInstance[];
    };
    const groupInstance = sortableModule.__instances.find(
      instance => instance.element.getAttribute("data-container-id") === containerId
    );
    const inventoryInstance = sortableModule.__instances.find(
      instance => instance.element.getAttribute("data-container-id") === "inventory"
    );

    expect(groupInstance).toBeDefined();
    expect(inventoryInstance).toBeDefined();

    const groupContainer: HTMLUListElement = groupList;

    act(() => {
      const item = document.createElement("li");
      item.setAttribute("data-topic", "Pricing");
      const from = document.createElement("ul");
      from.setAttribute("data-container-id", "inventory");
      const to = document.createElement("ul");
      to.setAttribute("data-container-id", containerId);

      groupInstance!.options.onEnd({
        item,
        from,
        to,
        oldIndex: 4,
        newIndex: 0,
      } as unknown as SortableEvent);
    });

    expect(within(groupContainer).getByText("Pricing")).toBeInTheDocument();
    const inventoryList = document.querySelector(
      'ul[data-container-id="inventory"]'
    ) as HTMLUListElement | null;
    if (!inventoryList) {
      throw new Error("Expected inventory list to exist");
    }
    const inventoryContainer: HTMLUListElement = inventoryList;
    expect(within(inventoryContainer).queryByText("Pricing")).not.toBeInTheDocument();
  });

  it("detects duplicate slugs in sitemap artifacts", () => {
    const nav = normalizeNav([
      { id: "home", label: "Home", slug: "home", children: [] },
      { id: "about", label: "About", slug: "home", children: [] },
    ]);

    const { warnings } = buildUrlArtifacts(nav);

    expect(warnings).toEqual(expect.arrayContaining([expect.stringContaining("Duplicate slug")]));
  });

  it("generates mermaid diagram text with expected nodes", () => {
    const nav: NavNode[] = normalizeNav([
      { id: "home", label: "Home", slug: "home", children: [] },
      {
        id: "about",
        label: "About",
        slug: "about",
        children: [{ id: "team", label: "Team", slug: "team", children: [] }],
      },
    ]);

    const diagram = buildSitemapMermaid(nav);
    expect(diagram).toContain('home["Home"]');
    expect(diagram).toContain('about["About"]');
    expect(diagram).toContain('about_team["Team"]');
    expect(diagram).toContain("about --> about_team");
  });
});
