"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowLeft, ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { resolveBackFallback, useSmartBack } from "./useSmartBack";

const SCROLL_SHOW_THRESHOLD = 240;
const RING_RADIUS = 20;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function FloatingScrollNav() {
  const pathname = usePathname() ?? "/";
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const rafRef = useRef<number | null>(null);

  const showBack = pathname !== "/";
  const handleBack = useSmartBack(resolveBackFallback(pathname));

  useEffect(() => {
    const syncScroll = () => {
      rafRef.current = null;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const nextProgress =
        maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;

      setVisible(scrollY > SCROLL_SHOW_THRESHOLD);
      setProgress(nextProgress);
    };

    const scheduleSync = () => {
      if (rafRef.current !== null) return;
      rafRef.current = requestAnimationFrame(syncScroll);
    };

    scheduleSync();
    window.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("resize", scheduleSync, { passive: true });

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      window.removeEventListener("scroll", scheduleSync);
      window.removeEventListener("resize", scheduleSync);
    };
  }, [pathname]);

  const handleScrollTop = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  const ringOffset = RING_CIRCUMFERENCE * (1 - progress);

  return (
    <div
      aria-hidden={!visible}
      className={cn(
        "fixed z-40 flex flex-col items-center gap-2.5 transition-all duration-300",
        "right-[max(0.875rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))]",
        "sm:right-6 sm:bottom-6",
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      )}
    >
      {showBack && (
        <button
          type="button"
          onClick={handleBack}
          tabIndex={visible ? 0 : -1}
          title="Go back"
          aria-label="Go back"
          className="group flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#09090B]/90 text-white shadow-[0_8px_24px_rgba(0,0,0,0.22)] backdrop-blur-md transition hover:border-[#10B981]/75 hover:bg-[#121215] hover:text-[#10B981] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
        >
          <ArrowLeft
            className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      )}

      <button
        type="button"
        onClick={handleScrollTop}
        tabIndex={visible ? 0 : -1}
        title="Scroll to top"
        aria-label="Scroll to top"
        className="group relative flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#09090B]/90 text-white shadow-[0_8px_24px_rgba(0,0,0,0.22)] backdrop-blur-md transition hover:bg-[#121215] hover:text-[#10B981] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
      >
        <svg
          width="44"
          height="44"
          viewBox="0 0 44 44"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -rotate-90"
        >
          <circle
            cx="22"
            cy="22"
            r={RING_RADIUS}
            fill="none"
            stroke="rgba(255, 255, 255, 0.16)"
            strokeWidth="2"
          />
          <circle
            cx="22"
            cy="22"
            r={RING_RADIUS}
            fill="none"
            stroke="#10B981"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={RING_CIRCUMFERENCE}
            strokeDashoffset={ringOffset}
          />
        </svg>
        <ArrowUp
          className="relative h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </button>
    </div>
  );
}
