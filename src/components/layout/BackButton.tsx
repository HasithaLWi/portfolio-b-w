"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

interface BackButtonProps {
  fallbackHref?: string;
  label?: string;
}

export function BackButton({
  fallbackHref = "/",
  label = "Back",
}: BackButtonProps) {
  const router = useRouter();

  const handleBack = () => {
    const isExternalEntry =
      document.referrer !== "" &&
      !document.referrer.startsWith(window.location.origin);

    if (window.history.length > 1 && !isExternalEntry) {
      router.back();
      return;
    }

    router.push(fallbackHref);
  };

  return (
    <button
      type="button"
      onClick={handleBack}
      aria-label={`Go back`}
      className="group inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-[#10B981]/60 hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
    >
      <ArrowLeft
        className="h-3.5 w-3.5 text-zinc-400 transition group-hover:-translate-x-0.5 group-hover:text-[#10B981]"
        aria-hidden="true"
      />
      <span>{label}</span>
    </button>
  );
}
