"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ChevronDown, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { developer, heroConfig } from "@/lib/data";
import { HeroRevealCanvas, type HeroLayoutTargets } from "./HeroRevealCanvas";

export function EditorialHero() {
  const shouldReduceMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);

  const sectionRef = useRef<HTMLElement | null>(null);
  const firstNameRef = useRef<HTMLSpanElement | null>(null);
  const lastNameRef = useRef<HTMLSpanElement | null>(null);
  const roleRef = useRef<HTMLDivElement | null>(null);
  const roleTextRef = useRef<HTMLDivElement | null>(null);
  const bioRef = useRef<HTMLParagraphElement | null>(null);
  const portraitBoxRef = useRef<HTMLDivElement | null>(null);

  const layoutTargets = useMemo<HeroLayoutTargets>(
    () => ({
      sectionRef,
      firstNameRef,
      lastNameRef,
      roleRef,
      roleTextRef,
      bioRef,
      portraitBoxRef,
    }),
    []
  );

  useEffect(() => {
    if (shouldReduceMotion || developer.roles.length <= 1) return;
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % developer.roles.length);
    }, heroConfig.roleSwitchIntervalMs);
    return () => clearInterval(timer);
  }, [shouldReduceMotion]);

  const activeRole = developer.roles[roleIndex] ?? developer.role;

  return (
    <section
      ref={sectionRef}
      aria-label={`${developer.name} Portfolio Hero`}
      className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden border-b border-[#E4E4E7] bg-white text-[#09090B]"
    >
      {/* Crisp White Studio Architectural Grid */}
      <div
        aria-hidden="true"
        className="editorial-grid-light pointer-events-none absolute inset-0 z-0"
      />

      {/* Full-Hero WebGL2 Fluid-Lightning Behind Reveal */}
      <HeroRevealCanvas
        targets={layoutTargets}
        firstName={developer.firstName}
        lastName={developer.lastName}
        activeRole={activeRole}
        bio={developer.bio}
        portraitSrc={developer.portraitImage}
        accentHex={heroConfig.webglAccentHex}
        frameCode={heroConfig.frameCode}
        frameLabel={heroConfig.frameLabel}
      />

      {/* Main 12-Column Split Composition */}
      <div className="relative mx-auto w-full max-w-7xl px-4 pt-24 pb-20 sm:px-6 sm:pt-28 sm:pb-24 lg:px-8 lg:pt-28 lg:pb-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Positioning, H1, Subtle Role Switcher, Bio & Actions */}
          <div className="min-w-0 lg:col-span-7">
            {/* Interactive Status Pill (z-30) */}
            <div className="relative z-30 inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-0.5 rounded-full border border-[#E4E4E7] bg-[#F6F6F7] px-3 py-1.5 text-[11px] font-medium text-[#09090B] sm:gap-2.5 sm:px-3.5 sm:text-xs">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#10B981]" />
              <span>{developer.statusText}</span>
              <span className="text-[#52525B]" aria-hidden="true">·</span>
              <span className="font-mono text-[10px] text-[#52525B] sm:text-[11px]">
                {developer.location}
              </span>
            </div>

            {/* Display Name (z-10 so WebGL blueprint outline overlays smoothly) */}
            <h1 className="relative z-10 mt-5 font-heading text-[clamp(2.25rem,7.2vw,4.9rem)] leading-[1.03] font-extrabold tracking-[-0.03em] text-[#09090B] select-none sm:mt-6">
              <span ref={firstNameRef} className="block">
                {developer.firstName}
              </span>
              <span ref={lastNameRef} className="block text-[#059669]">
                {developer.lastName}
              </span>
            </h1>

            {/* Subtle Role Switcher */}
            <div
              ref={roleRef}
              className="relative z-10 mt-4 flex min-h-[28px] items-start gap-2 sm:mt-5 sm:items-center sm:gap-2.5"
            >
              <span className="font-mono text-xs font-semibold text-[#059669] sm:text-sm">
                &gt;
              </span>
              <div ref={roleTextRef} className="min-w-0 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeRole}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-block font-mono text-xs font-semibold tracking-wide text-[#09090B] uppercase sm:text-[15px]"
                  >
                    {activeRole}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            {/* Concise Engineering Summary */}
            <p
              ref={bioRef}
              className="relative z-10 mt-4 max-w-xl text-sm leading-relaxed text-[#52525B] sm:mt-5 sm:text-lg"
            >
              {developer.bio}
            </p>

            {/* Primary & Secondary CTAs + Social Strip (z-30 always clickable) */}
            <div className="relative z-30 mt-7 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-3.5">
              <Link
                href={heroConfig.primaryCta.href}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#09090B] bg-[#09090B] px-5 py-2.5 text-sm font-semibold text-white transition hover:border-[#059669] hover:bg-[#059669] sm:px-6 sm:py-3"
              >
                <span>{heroConfig.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href={heroConfig.secondaryCta.href}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#E4E4E7] bg-white px-5 py-2.5 text-sm font-semibold text-[#09090B] transition hover:border-[#09090B] hover:bg-[#F6F6F7] sm:px-6 sm:py-3"
              >
                <span>{heroConfig.secondaryCta.label}</span>
              </Link>

              <div className="flex items-center gap-2 sm:pl-1">
                <a
                  href={developer.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E4E4E7] bg-white text-[#09090B] transition hover:border-[#09090B] hover:bg-[#F6F6F7] sm:h-10 sm:w-10"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                <a
                  href={developer.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E4E4E7] bg-white text-[#09090B] transition hover:border-[#09090B] hover:bg-[#F6F6F7] sm:h-10 sm:w-10"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${developer.email}`}
                  aria-label="Email"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E4E4E7] bg-white text-[#09090B] transition hover:border-[#09090B] hover:bg-[#F6F6F7] sm:h-10 sm:w-10"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Subtle Hover Blueprint Hint */}
            <p className="relative z-30 mt-7 hidden items-center gap-2 font-mono text-[11px] tracking-wider text-[#52525B] uppercase lg:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
              <span>{heroConfig.hoverHint}</span>
            </p>
          </div>

          {/* Right Column: Grounded Architectural Portrait Stage */}
          <div className="min-w-0 lg:col-span-5">
            <div
              ref={portraitBoxRef}
              className="relative z-10 mx-auto flex h-[340px] w-full max-w-[360px] flex-col justify-between overflow-hidden rounded-2xl border border-[#E4E4E7] bg-[#F6F6F7] min-[380px]:h-[380px] sm:h-[460px] sm:max-w-[420px] lg:ml-auto lg:h-[510px]"
            >
              {/* Soft Studio Radial Backdrop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 50% 38%, #FFFFFF 0%, #F1F1F3 62%, #E8E8EC 100%)",
                }}
              />

              {/* Frame Top Metadata Bar */}
              <div className="relative z-10 flex items-center justify-between gap-2 border-b border-[#E4E4E7]/80 bg-white/70 px-3.5 py-2.5 backdrop-blur-sm sm:px-4 sm:py-3">
                <span className="shrink-0 font-mono text-[10px] font-semibold tracking-wider text-[#059669] sm:text-[11px]">
                  {heroConfig.frameCode}
                </span>
                <span className="truncate font-mono text-[8.5px] tracking-[0.04em] text-[#52525B] uppercase sm:text-[9.5px] sm:tracking-[0.08em]">
                  {heroConfig.frameLabel}
                </span>
              </div>

              {/* Grounded Portrait Image */}
              <div className="relative z-10 flex-1 overflow-hidden">
                <Image
                  src={developer.portraitImage}
                  alt={developer.name}
                  fill
                  priority
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 420px, 420px"
                  className="object-contain object-bottom px-3 pt-2 select-none"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Down Capsule Indicator (z-30) */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="group absolute bottom-5 left-1/2 z-30 flex h-10 w-6 -translate-x-1/2 items-center justify-center rounded-full border border-[#E4E4E7] bg-white/90 text-[#09090B] backdrop-blur-sm transition hover:border-[#09090B] sm:bottom-7"
      >
        <ChevronDown
          className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
          aria-hidden="true"
        />
      </a>
    </section>
  );
}
