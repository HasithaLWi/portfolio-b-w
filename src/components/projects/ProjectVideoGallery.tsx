"use client";

import React, { useState } from "react";
import { Film, Play } from "lucide-react";
import type { VideoAsset } from "@/lib/data";
import { cn, getYoutubeId } from "@/lib/utils";

interface ProjectVideoGalleryProps {
  videos: VideoAsset[];
  projectTitle: string;
}

export function ProjectVideoGallery({
  videos,
  projectTitle,
}: ProjectVideoGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [videoFailed, setVideoFailed] = useState(false);

  if (!videos || videos.length === 0) return null;

  const activeVideo = videos[selectedIndex] ?? videos[0];
  const youtubeId = activeVideo.url ? getYoutubeId(activeVideo.url) : null;
  const hasPlayableSource = Boolean(activeVideo.url) && !videoFailed;

  return (
    <div className="space-y-6">
      <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#0A0A0C]">
        {/* Top Theater Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-5 py-3.5">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#10B981]" />
            <span className="font-mono text-xs font-medium text-zinc-200">
              {activeVideo.title}
            </span>
          </div>
          <span className="font-mono text-[11px] text-zinc-400">
            {activeVideo.duration}
          </span>
        </div>

        {/* Video Viewport or Ready Placeholder */}
        <div className="relative aspect-video w-full bg-[#050505]">
          {hasPlayableSource && youtubeId ? (
            <iframe
              key={activeVideo.url}
              src={`https://www.youtube.com/embed/${youtubeId}?rel=0`}
              title={`${projectTitle} — ${activeVideo.title}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full border-0"
            />
          ) : hasPlayableSource && activeVideo.url ? (
            <video
              key={activeVideo.url}
              src={activeVideo.url}
              controls
              playsInline
              preload="metadata"
              onError={() => setVideoFailed(true)}
              className="h-full w-full object-contain"
            />
          ) : (
            <div className="editorial-grid-dark relative flex h-full w-full flex-col items-center justify-center px-6 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/5 text-[#10B981]">
                <Film className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="mt-4 font-heading text-lg font-semibold text-white">
                Demo Video Placeholder Ready
              </p>
              <p className="mt-2 max-w-md text-xs leading-relaxed text-zinc-400 sm:text-sm">
                {activeVideo.caption}
              </p>
              <span className="mt-4 rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-3.5 py-1 font-mono text-[11px] text-[#10B981]">
                Configure url in src/lib/data.ts
              </span>
            </div>
          )}
        </div>

        {hasPlayableSource && activeVideo.caption && (
          <div className="border-t border-white/10 px-5 py-3 text-xs leading-relaxed text-zinc-400">
            {activeVideo.caption}
          </div>
        )}
      </div>

      {/* Playlist Selector when multiple videos exist */}
      {videos.length > 1 && (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((video, idx) => {
            const active = idx === selectedIndex;
            return (
              <button
                key={video.title}
                type="button"
                onClick={() => {
                  setSelectedIndex(idx);
                  setVideoFailed(false);
                }}
                className={cn(
                  "flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 text-left transition",
                  active
                    ? "border-[#10B981]/60 bg-white/[0.08] text-white"
                    : "border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/25 hover:text-white"
                )}
              >
                <span
                  className={cn(
                    "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border",
                    active
                      ? "border-[#10B981] bg-[#10B981] text-[#050505]"
                      : "border-white/15 bg-white/5 text-zinc-400"
                  )}
                >
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold">{video.title}</p>
                  <p className="mt-1 font-mono text-[11px] text-zinc-500">
                    {video.duration}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
