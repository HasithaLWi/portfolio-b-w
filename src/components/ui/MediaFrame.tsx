"use client";

import React, { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import type { MediaAsset } from "@/lib/data";

interface MediaFrameProps {
  media: MediaAsset;
  className?: string;
  compact?: boolean;
  showPlaceholderBadge?: boolean;
}

export function MediaFrame({
  media,
  className,
  compact = false,
  showPlaceholderBadge = true,
}: MediaFrameProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (media.imagePath && !imgFailed) {
    return (
      <div
        className={cn(
          "relative overflow-hidden rounded-xl border border-[#E4E4E7] bg-[#0A0A0C]",
          compact ? "aspect-[16/10]" : "aspect-[16/9]",
          className
        )}
      >
        <Image
          src={media.imagePath}
          alt={media.title}
          fill
          onError={() => setImgFailed(true)}
          className="object-cover object-top"
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/12 bg-gradient-to-br from-[#0A0A0C] via-[#111114] to-[#050505] p-4 text-white select-none",
        compact ? "min-h-[205px]" : "min-h-[260px]",
        className
      )}
    >
      {/* Monochrome architectural grid */}
      <div
        aria-hidden="true"
        className="editorial-grid-dark pointer-events-none absolute inset-0 opacity-55"
      />

      {/* Window Chrome Bar */}
      <div className="relative z-10 flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-[#10B981]/75" />
        </div>
        <span className="truncate font-mono text-[10px] tracking-wider text-zinc-400 uppercase">
          {media.title}
        </span>
      </div>

      {/* Variant Wireframe Preview — Pure Black, White & Emerald */}
      <div className="relative z-10 my-3 grid flex-1 items-center">
        {media.placeholderVariant === "mobile" ? (
          <div className="mx-auto flex w-44 flex-col gap-2 rounded-2xl border border-white/15 bg-black/50 p-3">
            <div className="mx-auto h-1 w-10 rounded-full bg-white/20" />
            <div className="rounded-lg border border-white/10 bg-white/[0.05] p-2.5">
              <div className="h-2 w-20 rounded bg-white/55" />
              <div className="mt-1.5 h-1.5 w-28 rounded bg-white/20" />
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <div className="h-10 rounded-lg border border-emerald-500/25 bg-emerald-500/10 p-2">
                <div className="h-1.5 w-8 rounded bg-emerald-400/75" />
              </div>
              <div className="h-10 rounded-lg border border-white/10 bg-white/[0.04] p-2">
                <div className="h-1.5 w-8 rounded bg-white/30" />
              </div>
            </div>
          </div>
        ) : media.placeholderVariant === "commerce" ? (
          <div className="grid grid-cols-3 gap-2.5">
            {[0, 1, 2].map((idx) => (
              <div
                key={idx}
                className="flex flex-col gap-2 rounded-lg border border-white/10 bg-white/[0.04] p-2.5"
              >
                <div className="h-12 rounded bg-white/[0.08]" />
                <div className="h-1.5 w-3/4 rounded bg-white/50" />
                <div className="flex items-center justify-between">
                  <div className="h-1.5 w-1/3 rounded bg-white/20" />
                  <div
                    className={cn(
                      "h-2.5 w-5 rounded-full",
                      idx === 0 ? "bg-[#10B981]" : "bg-white/80"
                    )}
                  />
                </div>
              </div>
            ))}
          </div>
        ) : media.placeholderVariant === "analytics" ? (
          <div className="space-y-2.5">
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2">
                <div className="h-1.5 w-10 rounded bg-white/30" />
                <div className="mt-1.5 h-3 w-14 rounded bg-white/75" />
              </div>
              <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2">
                <div className="h-1.5 w-10 rounded bg-white/30" />
                <div className="mt-1.5 h-3 w-12 rounded bg-white/45" />
              </div>
              <div className="rounded-lg border border-emerald-500/25 bg-emerald-500/10 p-2">
                <div className="h-1.5 w-10 rounded bg-emerald-300/60" />
                <div className="mt-1.5 h-3 w-11 rounded bg-emerald-400/80" />
              </div>
            </div>
            <div className="grid grid-cols-12 gap-2">
              <div className="col-span-8 flex h-16 items-end gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] p-2.5">
                <div className="h-4 flex-1 rounded-t bg-white/15" />
                <div className="h-6 flex-1 rounded-t bg-white/25" />
                <div className="h-9 flex-1 rounded-t bg-emerald-400/65" />
                <div className="h-5 flex-1 rounded-t bg-white/20" />
                <div className="h-11 flex-1 rounded-t bg-emerald-400/80" />
                <div className="h-8 flex-1 rounded-t bg-white/55" />
              </div>
              <div className="col-span-4 space-y-1.5 rounded-lg border border-white/10 bg-white/[0.04] p-2.5">
                <div className="h-1.5 w-full rounded bg-white/40" />
                <div className="h-1.5 w-4/5 rounded bg-emerald-400/65" />
                <div className="h-1.5 w-3/5 rounded bg-white/25" />
                <div className="h-1.5 w-2/5 rounded bg-white/15" />
              </div>
            </div>
          </div>
        ) : media.placeholderVariant === "terminal" ? (
          <div className="rounded-lg border border-white/12 bg-black/60 p-3 font-mono text-[10px]">
            <div className="flex items-center gap-2 text-emerald-400">
              <span>$</span>
              <span className="h-2 w-28 rounded bg-white/50" />
            </div>
            <div className="mt-2.5 space-y-1.5">
              <div className="h-1.5 w-4/5 rounded bg-white/25" />
              <div className="h-1.5 w-3/5 rounded bg-emerald-400/45" />
              <div className="h-1.5 w-2/3 rounded bg-white/20" />
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2">
              <div className="h-2 w-16 rounded bg-white/30" />
              <div className="h-3.5 w-14 rounded-full bg-emerald-500/80" />
            </div>
          </div>
        ) : media.placeholderVariant === "extension" ? (
          <div className="grid grid-cols-12 gap-2.5">
            <div className="col-span-8 flex flex-col justify-between rounded-lg border border-white/12 bg-black/55 p-3">
              <div className="h-10 rounded bg-white/[0.06]" />
              <div className="mt-2 space-y-1.5">
                <div className="mx-auto h-2 w-3/4 rounded-full bg-white/75" />
                <div className="mx-auto h-2 w-2/3 rounded-full bg-emerald-400/80" />
              </div>
            </div>
            <div className="col-span-4 space-y-2 rounded-lg border border-white/12 bg-white/[0.05] p-2.5">
              <div className="h-2 w-10 rounded bg-white/45" />
              <div className="h-1.5 w-full rounded bg-white/20" />
              <div className="h-1.5 w-4/5 rounded bg-emerald-400/60" />
              <div className="mt-2 h-4 w-full rounded bg-white/15" />
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-12 gap-2.5">
            <div className="col-span-3 space-y-2 rounded-lg border border-white/10 bg-white/[0.04] p-2">
              <div className="h-2 w-10 rounded bg-white/45" />
              <div className="h-1.5 w-full rounded bg-emerald-400/60" />
              <div className="h-1.5 w-3/4 rounded bg-white/20" />
              <div className="h-1.5 w-5/6 rounded bg-white/15" />
            </div>
            <div className="col-span-9 space-y-2">
              <div className="grid grid-cols-3 gap-2">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="rounded-lg border border-white/10 bg-white/[0.04] p-2">
                    <div className="h-1.5 w-8 rounded bg-white/25" />
                    <div
                      className={cn(
                        "mt-1.5 h-2.5 w-12 rounded",
                        i === 1 ? "bg-emerald-400/75" : "bg-white/60"
                      )}
                    />
                  </div>
                ))}
              </div>
              <div className="flex h-14 items-end gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] p-2.5">
                <div className="h-4 flex-1 rounded-t bg-white/15" />
                <div className="h-7 flex-1 rounded-t bg-white/30" />
                <div className="h-9 flex-1 rounded-t bg-emerald-400/65" />
                <div className="h-6 flex-1 rounded-t bg-white/25" />
                <div className="h-10 flex-1 rounded-t bg-emerald-400/85" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Highlights Footer */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {media.highlights.slice(0, 3).map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-0.5 text-[10px] font-medium tracking-wide text-zinc-200"
            >
              {item}
            </span>
          ))}
        </div>
        {showPlaceholderBadge && (
          <span className="font-mono text-[9px] tracking-widest text-zinc-500 uppercase">
            Preview Slot
          </span>
        )}
      </div>
    </div>
  );
}
