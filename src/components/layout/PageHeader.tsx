import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { BackButton } from "./BackButton";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs?: BreadcrumbItem[];
  backHref?: string;
  showBackButton?: boolean;
  children?: React.ReactNode;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbs,
  backHref,
  showBackButton = true,
  children,
}: PageHeaderProps) {
  const resolvedBackHref =
    backHref ??
    breadcrumbs?.findLast((crumb) => Boolean(crumb.href))?.href ??
    "/";

  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#050505] pt-24 pb-12 text-white sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20">
      <div
        aria-hidden="true"
        className="obsidian-radial-glow pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="editorial-grid-dark pointer-events-none absolute inset-0 opacity-50"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {(showBackButton || (breadcrumbs && breadcrumbs.length > 0)) && (
          <div className="mb-6 flex flex-wrap items-center gap-3">
            {showBackButton && <BackButton fallbackHref={resolvedBackHref} />}

            {showBackButton && breadcrumbs && breadcrumbs.length > 0 && (
              <span
                aria-hidden="true"
                className="hidden h-4 w-px bg-white/15 sm:inline-block"
              />
            )}

            {breadcrumbs && breadcrumbs.length > 0 && (
              <nav
                aria-label="Breadcrumb"
                className="flex flex-wrap items-center gap-1.5 text-xs text-zinc-400"
              >
                <Link href="/" className="transition hover:text-white">
                  Home
                </Link>
                {breadcrumbs.map((crumb) => (
                  <React.Fragment key={crumb.label}>
                    <ChevronRight className="h-3.5 w-3.5 text-zinc-600" aria-hidden="true" />
                    {crumb.href ? (
                      <Link href={crumb.href} className="transition hover:text-white">
                        {crumb.label}
                      </Link>
                    ) : (
                      <span className="text-zinc-200">{crumb.label}</span>
                    )}
                  </React.Fragment>
                ))}
              </nav>
            )}
          </div>
        )}

        <p className="font-mono text-xs font-semibold tracking-[0.24em] text-[#10B981] uppercase">
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-3xl font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
          {description}
        </p>

        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
