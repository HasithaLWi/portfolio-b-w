import type { Metadata } from "next";
import React from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProjectDirectory } from "@/components/projects/ProjectDirectory";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { getPublishedProjects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore full-stack web applications, React Native mobile apps, desktop POS & ORM suites, and applied AI/data science projects.",
};

export default function ProjectsPage() {
  const allProjects = getPublishedProjects();

  return (
    <>
      <PageHeader
        eyebrow="COMPLETE PORTFOLIO"
        title="Software engineered across web, mobile, desktop, and AI."
        description={`All ${allProjects.length} projects spanning my GitHub repositories — paired frontend/backend architectures, standalone desktop systems, mobile apps, and clinical data pipelines.`}
        breadcrumbs={[{ label: "Projects" }]}
      />

      <section className="border-b border-[#E4E4E7] bg-white py-14 text-[#09090B] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProjectDirectory projects={allProjects} />
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
