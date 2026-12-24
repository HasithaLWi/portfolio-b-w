import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Download,
  ExternalLink,
  Keyboard,
  Lock,
} from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectScreenshots } from "@/components/projects/ProjectScreenshots";
import { ProjectVideoGallery } from "@/components/projects/ProjectVideoGallery";
import { MediaFrame } from "@/components/ui/MediaFrame";
import {
  getProjectBySlug,
  getPublishedProjects,
  getRelatedProjects,
} from "@/lib/data";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getPublishedProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} — Case Study`,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const related = getRelatedProjects(project.slug, 2);

  return (
    <>
      {/* 1. Dark Case Study Hero Header */}
      <PageHeader
        eyebrow={`${project.categoryLabel} · ${project.projectType}`}
        title={project.title}
        description={project.shortDescription}
        breadcrumbs={[
          { label: "Projects", href: "/projects" },
          { label: project.title },
        ]}
      >
        <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-300">
          <span className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono font-medium">
            Year: {project.year}
          </span>
          <span className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono font-medium">
            Category: {project.category}
          </span>
          {project.releaseTag && (
            <span className="rounded-full border border-[#10B981]/35 bg-[#10B981]/10 px-3.5 py-1.5 font-mono font-medium text-[#10B981]">
              Release {project.releaseTag}
            </span>
          )}
          {project.sourceBadge && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono font-medium text-zinc-300">
              <Lock className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
              <span>{project.sourceBadge}</span>
            </span>
          )}
          {project.repoLinks.map((repo) => (
            <a
              key={repo.url}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 font-semibold text-white transition hover:border-[#10B981] hover:text-[#10B981]"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>{repo.label}</span>
            </a>
          ))}
          {project.downloads && project.downloads.length > 0 && (
            <a
              href="#downloads"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#10B981] px-4 py-1.5 font-semibold text-[#050505] transition hover:bg-white"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download {project.releaseTag ?? "Release"}</span>
            </a>
          )}
          {project.liveLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 font-semibold text-[#050505] transition hover:bg-[#10B981]"
            >
              <span>Live Preview</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </PageHeader>

      {/* 2. White Visual Hero & Case Study Narrative */}
      <section className="border-b border-[#E4E4E7] bg-white py-12 text-[#09090B] sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl border border-[#E4E4E7] bg-[#0A0A0C] p-2.5 sm:p-5">
            <MediaFrame
              media={project.thumbnail}
              showPlaceholderBadge={!project.thumbnail.imagePath}
              className="min-h-[210px] sm:min-h-[360px] lg:min-h-[420px]"
            />
          </div>

          <div className="mt-14 grid gap-12 lg:grid-cols-12">
            {/* Main Narrative */}
            <div className="space-y-10 lg:col-span-8">
              <div>
                <h2 className="font-heading text-2xl font-bold text-[#09090B]">
                  Project Overview
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#52525B]">
                  {project.caseStudy.overview}
                </p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#E4E4E7] bg-[#F6F6F7] p-6">
                  <h3 className="font-heading text-lg font-semibold text-[#09090B]">
                    The Challenge
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
                    {project.caseStudy.challenge}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#E4E4E7] bg-[#F6F6F7] p-6">
                  <h3 className="font-heading text-lg font-semibold text-[#09090B]">
                    The Solution
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
                    {project.caseStudy.solution}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-[#E4E4E7] bg-white p-6">
                <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#059669] uppercase">
                  System Architecture
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#52525B] sm:text-base">
                  {project.caseStudy.architecture}
                </p>
              </div>

              <div>
                <h2 className="font-heading text-2xl font-bold text-[#09090B]">
                  Key Engineering Features
                </h2>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {project.caseStudy.keyFeatures.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 rounded-xl border border-[#E4E4E7] bg-white p-4 text-sm text-[#09090B]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {project.usage && (
                <div id="usage" className="rounded-2xl border border-[#E4E4E7] bg-[#F6F6F7] p-6 sm:p-7">
                  <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#059669] uppercase">
                    INSTALLATION &amp; USAGE GUIDE
                  </p>
                  <h2 className="mt-2 font-heading text-2xl font-bold text-[#09090B]">
                    How to Install &amp; Use
                  </h2>
                  <ol className="mt-5 space-y-3">
                    {project.usage.steps.map((step, idx) => (
                      <li
                        key={step}
                        className="flex items-start gap-3.5 rounded-xl border border-[#E4E4E7] bg-white p-4 text-sm text-[#09090B]"
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#09090B] font-mono text-[11px] font-bold text-[#10B981]">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ol>

                  {project.usage.shortcuts && project.usage.shortcuts.length > 0 && (
                    <div className="mt-6 rounded-xl border border-[#E4E4E7] bg-white p-4">
                      <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#09090B] uppercase">
                        <Keyboard className="h-3.5 w-3.5 text-[#059669]" aria-hidden="true" />
                        <span>Keyboard Shortcuts</span>
                      </div>
                      <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                        {project.usage.shortcuts.map((sc) => (
                          <div
                            key={sc.keys}
                            className="flex items-center justify-between gap-3 rounded-lg border border-[#E4E4E7] bg-[#F6F6F7] px-3 py-2 text-xs"
                          >
                            <kbd className="shrink-0 rounded border border-[#E4E4E7] bg-white px-2 py-0.5 font-mono text-[11px] font-semibold whitespace-nowrap text-[#09090B]">
                              {sc.keys}
                            </kbd>
                            <span className="text-right text-[#52525B]">{sc.action}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {project.usage.notes && project.usage.notes.length > 0 && (
                    <ul className="mt-4 space-y-1.5 text-xs text-[#52525B]">
                      {project.usage.notes.map((note) => (
                        <li key={note} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#059669]" />
                          <span className="leading-relaxed">{note}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>

            {/* Sticky Sidebar */}
            <aside className="space-y-6 lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
              {project.downloads && project.downloads.length > 0 && (
                <div
                  id="downloads"
                  className="rounded-2xl border border-[#09090B] bg-[#09090B] p-6 text-white"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-mono text-xs font-semibold tracking-[0.16em] text-[#10B981] uppercase">
                      Releases &amp; Downloads
                    </h2>
                    {project.releaseTag && (
                      <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-white">
                        {project.releaseTag}
                      </span>
                    )}
                  </div>
                  <div className="mt-4 space-y-2.5">
                    {project.downloads.map((dl) => (
                      <a
                        key={dl.fileName}
                        href={dl.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-3 rounded-xl border border-white/12 bg-white/[0.04] p-3 transition hover:border-[#10B981] hover:bg-white/[0.08]"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <p className="truncate text-xs font-semibold text-white">
                              {dl.label}
                            </p>
                            {dl.recommended && (
                              <span className="rounded bg-[#10B981]/20 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-[#10B981] uppercase">
                                Recommended
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 truncate font-mono text-[10px] text-zinc-400">
                            {dl.platform}
                            {dl.size ? ` · ${dl.size}` : ""}
                          </p>
                        </div>
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition group-hover:border-[#10B981] group-hover:bg-[#10B981] group-hover:text-[#050505]">
                          <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </a>
                    ))}
                  </div>
                  {project.releaseUrl && (
                    <a
                      href={project.releaseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-zinc-300 underline underline-offset-4 transition hover:text-white"
                    >
                      <span>View GitHub Release Notes</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}

              <div className="rounded-2xl border border-[#E4E4E7] bg-[#F6F6F7] p-6">
                <h2 className="font-mono text-xs font-semibold tracking-[0.16em] text-[#09090B] uppercase">
                  Direct Contributions
                </h2>
                <p className="mt-2 text-xs text-[#52525B]">
                  Role: <strong className="text-[#09090B]">{project.role}</strong>
                </p>
                <ul className="mt-4 space-y-2.5">
                  {project.contributions.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 rounded-lg border border-[#E4E4E7] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#09090B] sm:text-sm"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#059669]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#E4E4E7] bg-white p-6">
                <h2 className="font-mono text-xs font-semibold tracking-[0.16em] text-[#09090B] uppercase">
                  Technology Stack
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#E4E4E7] bg-[#F6F6F7] px-3.5 py-1.5 font-mono text-xs font-medium text-[#09090B]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {project.caseStudy.outcomes.length > 0 && (
                <div className="rounded-2xl border border-[#09090B] bg-[#09090B] p-6 text-white">
                  <h2 className="font-mono text-xs font-semibold tracking-[0.16em] text-[#10B981] uppercase">
                    Observed Outcome
                  </h2>
                  <ul className="mt-4 space-y-2.5 text-sm text-zinc-200">
                    {project.caseStudy.outcomes.map((outcome) => (
                      <li key={outcome} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#10B981]" />
                        <span className="leading-relaxed">{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>

      {/* 3. Dark Video Demonstration Gallery */}
      {project.videos.length > 0 && (
        <section className="border-b border-white/10 bg-[#09090B] py-16 text-white sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="mb-6">
              <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#10B981] uppercase">
                WORKING DEMONSTRATION
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-white sm:text-3xl">
                Video Showcase &amp; Walkthroughs
              </h2>
            </div>
            <ProjectVideoGallery
              videos={project.videos}
              projectTitle={project.title}
            />
          </div>
        </section>
      )}

      {/* 4. Alabaster Screenshots Gallery with Lightbox */}
      {project.screenshots.length > 0 && (
        <section className="border-b border-[#E4E4E7] bg-[#F6F6F7] py-16 text-[#09090B] sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#059669] uppercase">
              INTERFACE GALLERY
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-[#09090B] sm:text-3xl">
              Screenshots &amp; Visual Previews
            </h2>
            <div className="mt-8">
              <ProjectScreenshots
                screenshots={project.screenshots}
                projectTitle={project.title}
              />
            </div>
          </div>
        </section>
      )}

      {/* 5. Related Projects */}
      {related.length > 0 && (
        <section className="border-b border-[#E4E4E7] bg-white py-16 text-[#09090B] sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-heading text-2xl font-bold text-[#09090B] sm:text-3xl">
                More Projects
              </h2>
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#09090B] transition hover:text-[#059669]"
              >
                <span>View All Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-8 grid gap-7 md:grid-cols-2">
              {related.map((item) => (
                <ProjectCard key={item.id} project={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. Case Study Bottom CTA */}
      <section className="bg-[#050505] py-16 text-white sm:py-20">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#10B981] uppercase">
              INTERESTED IN SIMILAR WORK?
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-white sm:text-3xl">
              Let&apos;s discuss your project or team requirements.
            </h2>
          </div>
          <Link
            href={`/contact?project=${encodeURIComponent(project.title)}`}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#050505] transition hover:bg-[#10B981]"
          >
            <span>Discuss a Project</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
