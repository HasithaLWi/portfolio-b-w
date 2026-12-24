import React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { capabilities, developer, getPublishedProjects, sectionContent } from "@/lib/data";
import { IconRenderer } from "@/components/ui/IconRenderer";
import { Reveal } from "@/components/ui/Reveal";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-b border-[#E4E4E7] bg-white py-16 text-[#09090B] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Split Intro (Zentynova IntroSection Rhythm) */}
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold tracking-[0.24em] text-[#059669] uppercase">
              {sectionContent.about.eyebrow}
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#09090B] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              {sectionContent.about.heading}
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#52525B] sm:text-lg">
              {developer.bio}
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#52525B] sm:text-base">
              {developer.secondaryBio}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#09090B] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#059669]"
              >
                <span>Browse All {getPublishedProjects().length} Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#E4E4E7] bg-white px-6 py-3 text-sm font-semibold text-[#09090B] transition hover:border-[#09090B] hover:bg-[#F6F6F7]"
              >
                <span>Discuss a Project</span>
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="rounded-2xl border border-[#E4E4E7] bg-[#F6F6F7] p-6 sm:p-7">
              <h3 className="font-mono text-xs font-semibold tracking-[0.2em] text-[#09090B] uppercase">
                {sectionContent.about.summaryTitle}
              </h3>
              <ul className="mt-5 space-y-3.5">
                {sectionContent.about.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#09090B] text-[#10B981]">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span className="leading-relaxed text-[#09090B]/85">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* 6 Engineering Capabilities Grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((cap, index) => (
            <Reveal key={cap.title} delay={index * 0.05}>
              <div className="group flex h-full flex-col justify-between rounded-2xl border border-[#E4E4E7] bg-white p-6 transition duration-300 hover:-translate-y-0.5 hover:border-[#09090B]/30 hover:shadow-[0_14px_34px_rgba(9,9,11,0.06)]">
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E4E4E7] bg-[#F6F6F7] text-[#09090B] transition group-hover:border-[#09090B] group-hover:bg-[#09090B] group-hover:text-[#10B981]">
                    <IconRenderer icon={cap.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-semibold text-[#09090B]">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                    {cap.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#E4E4E7] pt-4">
                  {cap.stackPreview.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-[#E4E4E7] bg-[#F6F6F7] px-2 py-0.5 font-mono text-[11px] font-medium text-[#09090B]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
