"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { developer, siteConfig } from "@/lib/data";
import { cn } from "@/lib/utils";

const HOME_SECTION_MAP: { id: string; href: string }[] = [
  { id: "skills", href: "/#skills" },
  { id: "projects", href: "/projects" },
  { id: "resume", href: "/#resume" },
  { id: "about", href: "/#about" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const [activeHomeHref, setActiveHomeHref] = useState<string>("/");
  const manualLockUntilRef = useRef(0);
  const mobileOpen = openForPath === pathname;

  useEffect(() => {
    const syncState = () => {
      setScrolled(window.scrollY > 24);

      if (pathname !== "/") return;
      if (performance.now() < manualLockUntilRef.current) return;

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;
      if (atBottom) {
        setActiveHomeHref("/#skills");
        return;
      }

      const triggerOffset = 140;
      let matched = "/";
      for (const sec of HOME_SECTION_MAP) {
        const el = document.getElementById(sec.id);
        if (el && el.getBoundingClientRect().top <= triggerOffset) {
          matched = sec.href;
          break;
        }
      }
      setActiveHomeHref(matched);
    };

    const rafId = requestAnimationFrame(syncState);
    window.addEventListener("scroll", syncState, { passive: true });
    window.addEventListener("resize", syncState, { passive: true });
    window.addEventListener("hashchange", syncState);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", syncState);
      window.removeEventListener("resize", syncState);
      window.removeEventListener("hashchange", syncState);
    };
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenForPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  // Subpages start with a dark PageHeader; homepage starts with the White Studio Hero
  const startsOnDarkHeader = pathname !== "/" && !scrolled && !mobileOpen;

  const isLinkActive = (href: string) => {
    if (pathname === "/") {
      return activeHomeHref === href;
    }
    if (href === "/") return false;
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleNavClick = (href: string) => {
    setOpenForPath(null);
    if (pathname === "/" && (href === "/" || href.startsWith("/#"))) {
      manualLockUntilRef.current = performance.now() + 750;
      setActiveHomeHref(href);
      if (href === "/") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-300",
        startsOnDarkHeader
          ? "border-white/12 bg-[#050505]/75 text-white backdrop-blur-xl"
          : scrolled || mobileOpen
            ? "border-[#E4E4E7] bg-white/95 text-[#09090B] shadow-[0_8px_28px_rgba(9,9,11,0.06)] backdrop-blur-xl"
            : "border-[#E4E4E7]/80 bg-white/85 text-[#09090B] backdrop-blur-md"
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-2 px-4 sm:gap-3 sm:px-6 lg:px-8">
        {/* Left Brand Lockup matching Zentynova structural bar */}
        <Link
          href="/"
          onClick={() => handleNavClick("/")}
          className="group flex min-w-0 items-center whitespace-nowrap focus:outline-none"
          aria-label={`${developer.name} Home`}
        >
          <span
            className={cn(
              "inline-flex shrink-0 items-center justify-center rounded-lg border px-2 py-1 font-mono text-[11px] font-bold tracking-tight transition sm:px-2.5 sm:text-xs",
              startsOnDarkHeader
                ? "border-white/20 bg-white/5 text-white group-hover:border-[#10B981]/60"
                : "border-[#09090B] bg-[#09090B] text-white group-hover:border-[#059669] group-hover:bg-[#059669]"
            )}
          >
            &lt;{siteConfig.monogram}/&gt;
          </span>
          <span
            aria-hidden="true"
            className={cn(
              "mx-2 h-4 w-px shrink-0 sm:mx-3.5 sm:h-5",
              startsOnDarkHeader ? "bg-white/20" : "bg-[#E4E4E7]"
            )}
          />
          <span className="truncate font-heading text-[10px] font-semibold tracking-[0.08em] min-[380px]:text-[11px] min-[380px]:tracking-[0.14em] sm:text-[13px] sm:tracking-[0.22em]">
            {siteConfig.wordmark}
          </span>
        </Link>

        {/* Center Navigation Links — shown at lg+ (1024px) to avoid tablet crowding at 768px */}
        <nav
          aria-label="Primary Navigation"
          className="hidden h-full items-center gap-6 lg:flex xl:gap-8"
        >
          {siteConfig.headerLinks.map((link) => {
            const active = isLinkActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => handleNavClick(link.href)}
                className={cn(
                  "relative inline-flex h-full items-center whitespace-nowrap text-sm transition-colors",
                  startsOnDarkHeader
                    ? active
                      ? "font-semibold text-white"
                      : "text-zinc-400 hover:text-white"
                    : active
                      ? "font-semibold text-[#09090B]"
                      : "text-[#52525B] hover:text-[#09090B]"
                )}
              >
                <span>{link.label}</span>
                {active && (
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-0 -bottom-px h-[2px] rounded-full",
                      startsOnDarkHeader ? "bg-[#10B981]" : "bg-[#059669]"
                    )}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-1.5 min-[380px]:gap-2 sm:gap-3">
          <a
            href={developer.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            title="View GitHub Profile"
            className={cn(
              "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition sm:h-9 sm:w-9",
              startsOnDarkHeader
                ? "border-white/20 bg-white/5 text-zinc-300 hover:border-white/45 hover:text-white"
                : "border-[#E4E4E7] bg-[#F6F6F7] text-[#09090B] hover:border-[#09090B]"
            )}
          >
            <GitHubIcon className="h-4 w-4" />
          </a>

          <Link
            href={siteConfig.headerCta.href}
            className={cn(
              "hidden shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap transition sm:inline-flex sm:px-5 sm:text-sm",
              startsOnDarkHeader
                ? "bg-white text-[#050505] hover:bg-zinc-200"
                : "bg-[#09090B] text-white hover:bg-[#059669]"
            )}
          >
            <span>{siteConfig.headerCta.label}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() =>
              setOpenForPath((prev) => (prev === pathname ? null : pathname))
            }
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className={cn(
              "inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border transition min-[380px]:h-10 min-[380px]:w-10 lg:hidden",
              startsOnDarkHeader
                ? "border-white/20 bg-white/5 text-white"
                : "border-[#E4E4E7] bg-[#F6F6F7] text-[#09090B]"
            )}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer (< 1024px) */}
      {mobileOpen && (
        <div className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-[#E4E4E7] bg-white px-4 py-5 text-[#09090B] shadow-[0_18px_40px_rgba(9,9,11,0.12)] sm:px-6 lg:hidden">
          <nav aria-label="Mobile Navigation" className="mx-auto flex max-w-xl flex-col gap-1">
            {siteConfig.headerLinks.map((link) => {
              const active = isLinkActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={cn(
                    "flex min-h-[44px] items-center justify-between rounded-xl px-3.5 py-2.5 text-sm transition",
                    active
                      ? "bg-[#F6F6F7] font-semibold text-[#09090B]"
                      : "text-[#52525B] hover:bg-[#F6F6F7] hover:text-[#09090B]"
                  )}
                >
                  <span>{link.label}</span>
                  {active && <span className="h-1.5 w-1.5 rounded-full bg-[#059669]" />}
                </Link>
              );
            })}

            <Link
              href={siteConfig.headerCta.href}
              onClick={() => setOpenForPath(null)}
              className="mt-3 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#09090B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#059669]"
            >
              <span>{siteConfig.headerCta.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
