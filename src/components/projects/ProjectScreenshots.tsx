"use client";

import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import type { MediaAsset } from "@/lib/data";
import { MediaFrame } from "@/components/ui/MediaFrame";

interface ProjectScreenshotsProps {
  screenshots: MediaAsset[];
  projectTitle: string;
}

export function ProjectScreenshots({
  screenshots,
  projectTitle,
}: ProjectScreenshotsProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % screenshots.length
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + screenshots.length) % screenshots.length
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, screenshots.length]);

  if (!screenshots || screenshots.length === 0) return null;

  const activeShot = activeIndex !== null ? screenshots[activeIndex] : null;

  return (
    <>
      <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        {screenshots.map((shot, idx) => (
          <div
            key={shot.title}
            className="group flex flex-col justify-between rounded-2xl border border-[#E4E4E7] bg-white p-4 transition duration-300 hover:border-[#09090B]/30 hover:shadow-[0_14px_34px_rgba(9,9,11,0.06)]"
          >
            <div>
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Inspect ${shot.title}`}
                className="relative block w-full cursor-pointer text-left focus:outline-none"
              >
                <MediaFrame
                  media={shot}
                  compact
                  showPlaceholderBadge={!shot.imagePath}
                  className="transition duration-300 group-hover:scale-[1.01]"
                />
                <span className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white opacity-90 transition lg:opacity-0 lg:group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </button>

              <h3 className="mt-4 font-heading text-base font-semibold text-[#09090B]">
                {shot.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#52525B]">
                {shot.caption}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Accessible Lightbox Modal */}
      {activeIndex !== null && activeShot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${projectTitle} — ${activeShot.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative max-h-[90dvh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0A0A0C] p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-4 border-b border-white/10 pb-3">
              <div>
                <p className="font-mono text-[11px] text-[#10B981] uppercase">
                  {projectTitle} · {activeIndex + 1} / {screenshots.length}
                </p>
                <h3 className="mt-0.5 font-heading text-base font-semibold text-white">
                  {activeShot.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close preview"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-white/40 hover:bg-white/15"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <MediaFrame
              media={activeShot}
              showPlaceholderBadge={!activeShot.imagePath}
              className="min-h-[220px] sm:min-h-[420px]"
            />

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-zinc-400 sm:text-sm">
                {activeShot.caption}
              </p>
              {screenshots.length > 1 && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + screenshots.length) %
                          screenshots.length
                      )
                    }
                    aria-label="Previous screenshot"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-white/40"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((activeIndex + 1) % screenshots.length)
                    }
                    aria-label="Next screenshot"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-white/40"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
