import React from "react";
import { EditorialHero } from "@/components/hero/EditorialHero";
import { AboutSection } from "@/components/home/AboutSection";
import { ResumeSection } from "@/components/home/ResumeSection";
import { ProjectsShowcase } from "@/components/home/ProjectsShowcase";
import { SkillsSection } from "@/components/home/SkillsSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export default function HomePage() {
  return (
    <>
      <EditorialHero />
      <AboutSection />
      <ResumeSection />
      <ProjectsShowcase />
      <SkillsSection />
      <FinalCtaSection />
    </>
  );
}
