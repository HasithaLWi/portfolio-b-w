"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Box,
  Code2,
  Cpu,
  Database,
  FileCode2,
  Film,
  Flame,
  Gamepad2,
  GitBranch,
  Layers,
  Monitor,
  Palette,
  Server,
  Smartphone,
  Sparkles,
  Terminal,
  Wrench,
} from "lucide-react";
import {
  developer,
  getContributionCount,
  sectionContent,
  skillCategories,
  skillsList,
  type SkillCategory,
} from "@/lib/data";
import { cn } from "@/lib/utils";

const CATEGORY_ICONS: Record<SkillCategory["id"], React.ComponentType<{ className?: string }>> = {
  languages: Code2,
  "web-mobile": Layers,
  "backend-data": Database,
  "desktop-ai": Cpu,
  "tools-3d": Wrench,
};

function SkillIcon({ name, className }: { name: string; className?: string }) {
  const n = name.toLowerCase();
  if (n.includes("react native") || n.includes("expo")) {
    return <Smartphone className={className} aria-hidden="true" />;
  }
  if (n.includes("react") || n.includes("next") || n.includes("vite")) {
    return <Code2 className={className} aria-hidden="true" />;
  }
  if (n.includes("typescript") || n.includes("javascript") || n.includes("python") || n === "java" || n === "c#" || n === "kotlin") {
    return <FileCode2 className={className} aria-hidden="true" />;
  }
  if (n === "rust" || n.includes("ffmpeg") || n.includes("docker")) {
    return <Terminal className={className} aria-hidden="true" />;
  }
  if (n.includes("node") || n.includes("express") || n.includes("spring")) {
    return <Server className={className} aria-hidden="true" />;
  }
  if (n.includes("mysql") || n.includes("postgres") || n.includes("mongo") || n.includes("hibernate") || n.includes("supabase")) {
    return <Database className={className} aria-hidden="true" />;
  }
  if (n.includes("firebase")) {
    return <Flame className={className} aria-hidden="true" />;
  }
  if (n.includes("javafx") || n.includes("electron") || n.includes("tauri")) {
    return <Monitor className={className} aria-hidden="true" />;
  }
  if (n.includes("gemini") || n.includes("jupyter") || n.includes("skia")) {
    return <Sparkles className={className} aria-hidden="true" />;
  }
  if (n.includes("git")) {
    return <GitBranch className={className} aria-hidden="true" />;
  }
  if (n.includes("figma") || n.includes("tailwind") || n.includes("gsap")) {
    return <Palette className={className} aria-hidden="true" />;
  }
  if (n.includes("unity")) {
    return <Gamepad2 className={className} aria-hidden="true" />;
  }
  if (n.includes("blender") || n.includes("webgl")) {
    return <Box className={className} aria-hidden="true" />;
  }
  if (n.includes("video")) {
    return <Film className={className} aria-hidden="true" />;
  }
  return <Code2 className={className} aria-hidden="true" />;
}

export function SkillsSection() {
  const [activeTab, setActiveTab] = useState<"all" | SkillCategory["id"]>("all");
  const shouldReduceMotion = useReducedMotion();

  const visibleCategories =
    activeTab === "all"
      ? skillCategories
      : skillCategories.filter((c) => c.id === activeTab);

  return (
    <section
      id="skills"
      className="relative overflow-hidden border-b border-white/10 bg-[#09090B] py-16 text-white sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="obsidian-radial-glow pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="editorial-grid-dark pointer-events-none absolute inset-0 opacity-45"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-white/10 pb-8">
          <p className="font-mono text-xs font-semibold tracking-[0.24em] text-[#10B981] uppercase">
            {sectionContent.skills.eyebrow}
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {sectionContent.skills.heading}
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-zinc-400">
            {sectionContent.skills.description}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("all")}
            className={cn(
              "min-h-[38px] cursor-pointer rounded-full px-4 py-2 font-mono text-xs font-semibold whitespace-nowrap transition",
              activeTab === "all"
                ? "bg-white text-[#050505]"
                : "border border-white/12 bg-white/[0.04] text-zinc-400 hover:border-white/30 hover:text-white"
            )}
          >
            All Skills
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveTab(cat.id)}
              className={cn(
                "min-h-[38px] cursor-pointer rounded-full px-4 py-2 font-mono text-xs font-semibold whitespace-nowrap transition",
                activeTab === cat.id
                  ? "bg-white text-[#050505]"
                  : "border border-white/12 bg-white/[0.04] text-zinc-400 hover:border-white/30 hover:text-white"
              )}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Categories Grid */}
        <motion.div layout className="mt-10 grid gap-7 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => {
              const CategoryIcon = CATEGORY_ICONS[category.id];
              const categorySkills = skillsList.filter(
                (s) => s.category === category.id
              );

              return (
                <motion.div
                  key={category.id}
                  layout
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col gap-6 rounded-2xl border border-white/12 bg-[#121215] p-6 transition hover:border-white/25"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#10B981]/30 bg-[#10B981]/10 text-[#10B981]">
                        <CategoryIcon className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="font-heading text-base font-semibold text-white">
                          {category.title}
                        </h3>
                        <p className="font-mono text-[11px] text-zinc-500 uppercase">
                          {categorySkills.length} technologies
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-2.5 min-[360px]:grid-cols-2 sm:gap-3">
                    {categorySkills.map((skill) => {
                      const projectCount = getContributionCount(skill.name);
                      const showCount =
                        developer.showSkillProjectCount &&
                        skill.isShowProjectCount !== false &&
                        projectCount > 0;

                      return (
                        <div
                          key={skill.name}
                          className="group flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#0A0A0C] p-2.5 transition hover:border-[#10B981]/45 sm:gap-3.5 sm:p-3.5"
                        >
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-200 transition group-hover:border-[#10B981]/40 group-hover:text-[#10B981]">
                            <SkillIcon name={skill.name} className="h-4 w-4" />
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-xs font-semibold text-zinc-100 sm:text-sm">
                              {skill.name}
                            </p>
                            {showCount && (
                              <p className="font-mono text-[10px] text-zinc-500 sm:text-[11px]">
                                {projectCount === 1
                                  ? "1 project"
                                  : `${projectCount} projects`}
                              </p>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
