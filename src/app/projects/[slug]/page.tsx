import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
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
      <section className="border-b border-[#E4E4E7] bg-white py-14 text-[#09090B] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl border border-[#E4E4E7] bg-[#0A0A0C] p-3 sm:p-5">
            <MediaFrame
              media={project.thumbnail}
              showPlaceholderBadge={!project.thumbnail.imagePath}
              className="min-h-[300px] sm:min-h-[420px]"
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
            </div>

            {/* Sticky Sidebar */}
            <aside className="space-y-6 lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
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
