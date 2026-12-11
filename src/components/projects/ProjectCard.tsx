import React from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import type { Project } from "@/lib/data";
import { MediaFrame } from "@/components/ui/MediaFrame";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex h-full flex-col justify-between rounded-2xl border border-[#E4E4E7] bg-white p-5 transition duration-300 hover:-translate-y-0.5 hover:border-[#09090B]/35 hover:shadow-[0_18px_40px_rgba(9,9,11,0.07)] sm:p-6">
      <div>
        <Link href={`/projects/${project.slug}`} className="block">
          <MediaFrame
            media={project.thumbnail}
            compact
            showPlaceholderBadge={!project.thumbnail.imagePath}
            className="transition duration-300 group-hover:scale-[1.01]"
          />
        </Link>

        {/* Category & Year Row */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-mono font-semibold tracking-[0.14em] text-[#059669] uppercase">
            {project.categoryLabel}
          </span>
          <span className="rounded-full border border-[#E4E4E7] bg-[#F6F6F7] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#09090B]">
            {project.projectType} · {project.year}
          </span>
        </div>

        <h3 className="mt-2.5 font-heading text-xl font-semibold text-[#09090B]">
          <Link
            href={`/projects/${project.slug}`}
            className="transition hover:text-[#059669]"
          >
            {project.title}
          </Link>
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
          {project.shortDescription}
        </p>

        {/* Signature Visible Contribution Box (Zentynova pattern) */}
        <div className="mt-5 rounded-xl border border-[#E4E4E7] bg-[#F6F6F7] p-3.5">
          <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#09090B] uppercase">
            Engineering Contributions
          </p>
          <ul className="mt-2.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {project.contributions.slice(0, 4).map((item) => (
              <li
                key={item}
                className="flex items-center gap-1.5 text-xs font-medium text-[#09090B]"
              >
                <CheckCircle2
                  className="h-3.5 w-3.5 shrink-0 text-[#059669]"
                  aria-hidden="true"
                />
                <span className="truncate">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Footer: Tech Stack, Repo Links & Case Study CTA */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E4E4E7] pt-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {project.techStack.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-[#E4E4E7] bg-[#F6F6F7] px-2 py-0.5 font-mono text-[11px] text-[#09090B]"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 3 && (
            <span className="font-mono text-[11px] text-[#52525B]">
              +{project.techStack.length - 3}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {project.repoLinks.map((repo) => (
            <a
              key={repo.url}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              title={`${project.title} — ${repo.label}`}
              aria-label={`${project.title} ${repo.label}`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E4E4E7] bg-white text-[#09090B] transition hover:border-[#09090B] hover:bg-[#F6F6F7]"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
            </a>
          ))}
          {project.liveLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              title="Live Deployment"
              aria-label={`${project.title} Live Site`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E4E4E7] bg-white text-[#09090B] transition hover:border-[#059669] hover:text-[#059669]"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1 text-sm font-semibold text-[#09090B] transition hover:text-[#059669]"
          >
            <span>Case Study</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
