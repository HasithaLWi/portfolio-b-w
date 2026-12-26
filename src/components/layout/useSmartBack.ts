"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";

/** Maps a route pathname to a safe parent route when direct browser history is unavailable. */
export function resolveBackFallback(pathname: string): string {
  if (pathname.startsWith("/projects/")) return "/projects";
  return "/";
}

/** Navigates back through internal history, falling back cleanly on external or direct visits. */
export function useSmartBack(fallbackHref = "/") {
  const router = useRouter();

  return useCallback(() => {
    const isExternalEntry =
      document.referrer !== "" &&
      !document.referrer.startsWith(window.location.origin);

    if (window.history.length > 1 && !isExternalEntry) {
      router.back();
      return;
    }

    router.push(fallbackHref);
  }, [router, fallbackHref]);
}
