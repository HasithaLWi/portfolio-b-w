import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { developer, siteConfig } from "@/lib/data";
import { formatCopyrightYear } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050505] text-zinc-300">
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-28 sm:px-6 sm:pt-14 sm:pb-24 lg:px-8 lg:pt-16 lg:pb-24">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3 text-white">
              <span className="inline-flex items-center justify-center rounded-lg border border-white/20 bg-white/5 px-2.5 py-1 font-mono text-xs font-bold tracking-tight text-white">
                &lt;{siteConfig.monogram}/&gt;
              </span>
              <div>
                <div className="font-heading text-sm font-semibold tracking-[0.2em] text-white">
                  {siteConfig.wordmark}
                </div>
                <div className="font-mono text-[10px] tracking-[0.25em] text-[#10B981] uppercase">
                  {developer.role}
                </div>
              </div>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-zinc-400">
              {developer.bio}
            </p>

            <div className="mt-6 flex items-center gap-2 text-xs text-zinc-400">
              <MapPin className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
              <span>{developer.location}</span>
            </div>
          </div>

          {/* Explore & Work Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="font-mono text-xs font-semibold tracking-[0.18em] text-white uppercase">
                Navigate
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                {siteConfig.footerExploreLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-zinc-400 transition hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs font-semibold tracking-[0.18em] text-white uppercase">
                Featured Work
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                {siteConfig.footerWorkLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-zinc-400 transition hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-mono text-xs font-semibold tracking-[0.18em] text-white uppercase">
                Direct Connect
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <a
                    href={`mailto:${developer.email}`}
                    className="inline-flex items-center gap-2 text-zinc-400 transition hover:text-white"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
                    <span className="truncate">Email</span>
                  </a>
                </li>
                <li>
                  <a
                    href={developer.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-zinc-400 transition hover:text-white"
                  >
                    <GitHubIcon className="h-3.5 w-3.5 text-zinc-400" />
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={developer.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-zinc-400 transition hover:text-white"
                  >
                    <LinkedInIcon className="h-3.5 w-3.5 text-zinc-400" />
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>
            © {formatCopyrightYear(siteConfig.copyrightStartYear)} {developer.name}. Built with Next.js &amp; Tailwind CSS.
          </p>
          <p className="font-mono text-[11px] text-zinc-500">
            {developer.responseSla}
          </p>
        </div>
      </div>
    </footer>
  );
}
