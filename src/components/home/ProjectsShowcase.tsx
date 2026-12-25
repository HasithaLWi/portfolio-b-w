"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  getFeaturedProjects,
  getPublishedProjects,
  sectionContent,
  type ProjectCategory,
} from "@/lib/data";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

type FilterOption = "Featured" | ProjectCategory;

const MAX_HOME_PROJECTS = 8;

const FILTER_TABS: FilterOption[] = [
  "Featured",
  "Web",
  "Mobile",
  "Desktop",
  "AI & Data",
  "Game",
];

export function ProjectsShowcase() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("Featured");
  const allPublished = getPublishedProjects();
  const featured = getFeaturedProjects().slice(0, MAX_HOME_PROJECTS);

  const visibleProjects = (
    activeFilter === "Featured"
      ? featured
      : allPublished.filter((p) => p.category === activeFilter)
  ).slice(0, MAX_HOME_PROJECTS);

  return (
    <section
      id="projects"
      className="border-b border-[#E4E4E7] bg-white py-16 text-[#09090B] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <p className="font-mono text-xs font-semibold tracking-[0.24em] text-[#059669] uppercase">
              {sectionContent.projects.eyebrow}
            </p>
            <h2 className="mt-3 max-w-2xl font-heading text-3xl font-bold tracking-tight text-[#09090B] sm:text-4xl">
              {sectionContent.projects.heading}
            </h2>
            <p className="mt-3 max-w-2xl text-base text-[#52525B]">
              {sectionContent.projects.description}
            </p>
          </Reveal>

          <Link
            href="/projects"
            className="inline-flex min-h-[44px] shrink-0 self-start items-center gap-2 rounded-full border border-[#E4E4E7] bg-[#F6F6F7] px-5 py-2.5 text-sm font-semibold text-[#09090B] transition hover:border-[#09090B] hover:bg-white md:self-auto"
          >
            <span>View All {allPublished.length} Projects</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-9 flex flex-wrap gap-2">
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveFilter(tab)}
                className={cn(
                  "min-h-[38px] cursor-pointer rounded-full px-4 py-2 font-mono text-xs font-semibold whitespace-nowrap tracking-wide transition",
                  isActive
                    ? "bg-[#09090B] text-white"
                    : "border border-[#E4E4E7] bg-[#F6F6F7] text-[#52525B] hover:border-[#09090B]/40 hover:text-[#09090B]"
                )}
              >
                {tab === "Featured" ? `Featured (${featured.length})` : tab}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid gap-7 md:grid-cols-2">
          {visibleProjects.map((project, index) => (
            <Reveal key={project.id} delay={Math.min(index * 0.06, 0.25)}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        {/* Bottom View All Projects CTA */}
        <Reveal delay={0.1}>
          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#E4E4E7] pt-8 text-center sm:flex-row sm:text-left">
            <p className="font-mono text-xs tracking-wide text-[#52525B]">
              Showing{" "}
              <span className="font-semibold text-[#09090B]">
                {visibleProjects.length}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-[#09090B]">
                {allPublished.length}
              </span>{" "}
              published projects
            </p>
            <Link
              href="/projects"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#09090B] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#059669]"
            >
              <span>View All {allPublished.length} Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
