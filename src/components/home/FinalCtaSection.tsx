import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { sectionContent } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";

export function FinalCtaSection() {
  return (
    <section
      id="contact-cta"
      className="relative overflow-hidden bg-[#050505] py-16 text-white sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="obsidian-radial-glow pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="editorial-grid-dark pointer-events-none absolute inset-0 opacity-45"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs font-semibold tracking-[0.26em] text-[#10B981] uppercase">
            {sectionContent.finalCta.eyebrow}
          </p>
          <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {sectionContent.finalCta.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            {sectionContent.finalCta.description}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href={sectionContent.finalCta.primaryCta.href}
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#050505] transition hover:bg-[#10B981] hover:text-[#050505]"
            >
              <span>{sectionContent.finalCta.primaryCta.label}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <a
              href={sectionContent.finalCta.secondaryCta.href}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-white/45 hover:bg-white/10"
            >
              <Mail className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
              <span>{sectionContent.finalCta.secondaryCta.label}</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
