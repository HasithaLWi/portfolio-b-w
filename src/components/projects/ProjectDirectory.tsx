"use client";

import React, { useState } from "react";
import { Search } from "lucide-react";
import type { Project, ProjectCategory } from "@/lib/data";
import { ProjectCard } from "./ProjectCard";
import { cn } from "@/lib/utils";

interface ProjectDirectoryProps {
  projects: Project[];
}

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Web",
  "Mobile",
  "Desktop",
  "AI & Data",
  "Game",
];

export function ProjectDirectory({ projects }: ProjectDirectoryProps) {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>("All");
  const [query, setQuery] = useState("");

  const filtered = projects.filter((project) => {
    const matchesCat =
      selectedCategory === "All" || project.category === selectedCategory;
    if (!matchesCat) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      project.title.toLowerCase().includes(q) ||
      project.shortDescription.toLowerCase().includes(q) ||
      project.techStack.some((t) => t.toLowerCase().includes(q)) ||
      project.categoryLabel.toLowerCase().includes(q)
    );
  });

  return (
    <div>
      {/* Filter & Search Bar */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#E4E4E7] pb-7 lg:flex-row lg:items-center">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const count =
              cat === "All"
                ? projects.length
                : projects.filter((p) => p.category === cat).length;
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "min-h-[38px] cursor-pointer rounded-full px-4 py-2 font-mono text-xs font-semibold whitespace-nowrap transition",
                  active
                    ? "bg-[#09090B] text-white"
                    : "border border-[#E4E4E7] bg-[#F6F6F7] text-[#52525B] hover:border-[#09090B]/40 hover:text-[#09090B]"
                )}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#52525B]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by title or stack..."
            aria-label="Filter projects"
            className="w-full rounded-full border border-[#E4E4E7] bg-[#F6F6F7] py-2.5 pr-4 pl-10 text-base text-[#09090B] placeholder:text-[#52525B] focus:border-[#09090B] focus:bg-white focus:outline-none sm:text-sm"
          />
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length > 0 ? (
        <div className="mt-10 grid gap-7 md:grid-cols-2">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="mt-12 rounded-2xl border border-[#E4E4E7] bg-[#F6F6F7] py-16 text-center">
          <p className="font-heading text-lg font-semibold text-[#09090B]">
            No matching projects found
          </p>
          <p className="mt-1 text-sm text-[#52525B]">
            Try clearing your search query or switching categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setQuery("");
            }}
            className="mt-5 cursor-pointer rounded-full bg-[#09090B] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#059669]"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
