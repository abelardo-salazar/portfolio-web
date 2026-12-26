import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { useProjectFilters } from "@/hooks/use-project-filters";
import type { Project } from "@/types/data";

const projects: Project[] = [
  {
    id: "1",
    slug: "core-ui",
    year: "2026",
    title: { es: "Core UI", en: "Core UI" },
    description: { es: "Sistema", en: "System" },
    tags: ["React", "TypeScript", "Storybook"],
    featured: true,
    images: [],
  },
  {
    id: "2",
    slug: "portfolio",
    year: "2026",
    title: { es: "Portafolio", en: "Portfolio" },
    description: { es: "Sitio web", en: "Website" },
    tags: ["React", "Next.js", "Sanity"],
    featured: true,
    images: [],
  },
];

describe("useProjectFilters", () => {
  it("filters by search query across title and tags", () => {
    const { result } = renderHook(() => useProjectFilters(projects, "en"));

    act(() => result.current.setSearch("portfolio"));
    expect(result.current.filteredProjects.map((p) => p.slug)).toEqual([
      "portfolio",
    ]);

    act(() => result.current.setSearch("storybook"));
    expect(result.current.filteredProjects.map((p) => p.slug)).toEqual([
      "core-ui",
    ]);
  });

  it("filters by multiple tags with AND logic and tracks availableTags", () => {
    const { result } = renderHook(() => useProjectFilters(projects, "en"));

    act(() => result.current.setActiveTags(["Storybook"]));
    expect(result.current.filteredProjects.map((p) => p.slug)).toEqual([
      "core-ui",
    ]);
    expect(result.current.availableTags.has("React")).toBe(true);
    expect(result.current.availableTags.has("Sanity")).toBe(false);
    expect(result.current.hasFilters).toBe(true);
  });

  it("clears search and activeTags", () => {
    const { result } = renderHook(() => useProjectFilters(projects, "en"));

    act(() => {
      result.current.setSearch("core");
      result.current.setActiveTags(["React"]);
    });
    expect(result.current.hasFilters).toBe(true);

    act(() => result.current.clearFilters());
    expect(result.current.hasFilters).toBe(false);
    expect(result.current.search).toBe("");
    expect(result.current.activeTags).toEqual([]);
    expect(result.current.filteredProjects).toHaveLength(2);
  });
});
