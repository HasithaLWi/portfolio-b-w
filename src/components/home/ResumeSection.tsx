import React from "react";
import Link from "next/link";
import { Briefcase, Calendar, Download, GraduationCap, Mail } from "lucide-react";
import { developer, education, experiences, sectionContent, type TimelineEntry } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";

function TimelineCard({ entry }: { entry: TimelineEntry }) {
  return (
    <div className="group relative pl-8 pb-8 last:pb-0">
      {/* Vertical tracker line */}
      <div className="absolute top-2 bottom-0 left-[11px] w-px bg-[#E4E4E7] group-last:hidden" />

      {/* Node marker */}
      <div className="absolute top-1.5 left-0 flex h-6 w-6 items-center justify-center rounded-full border border-[#E4E4E7] bg-white transition group-hover:border-[#059669]">
        <span className="h-2 w-2 rounded-full bg-[#09090B] transition group-hover:bg-[#059669]" />
      </div>

      <div className="rounded-2xl border border-[#E4E4E7] bg-white p-6 transition duration-300 hover:border-[#09090B]/30 hover:shadow-[0_12px_28px_rgba(9,9,11,0.05)]">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h4 className="font-heading text-base font-semibold text-[#09090B]">
              {entry.title}
            </h4>
            <p className="mt-0.5 text-sm font-medium text-[#52525B]">
              {entry.organization}
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E4E7] bg-[#F6F6F7] px-3 py-1 font-mono text-[11px] font-medium text-[#09090B]">
            <Calendar className="h-3 w-3 text-[#059669]" aria-hidden="true" />
            <span>{entry.period}</span>
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[#52525B]">
          {entry.description}
        </p>

        {entry.tags && entry.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#E4E4E7] pt-3.5">
            {entry.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-[#E4E4E7] bg-[#F6F6F7] px-2 py-0.5 font-mono text-[11px] text-[#09090B]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function ResumeSection() {
  return (
    <section
      id="resume"
      className="border-b border-[#E4E4E7] bg-[#F6F6F7] py-20 text-[#09090B] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#E4E4E7] pb-8 md:flex-row md:items-end">
          <Reveal>
            <p className="font-mono text-xs font-semibold tracking-[0.24em] text-[#059669] uppercase">
              {sectionContent.resume.eyebrow}
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#09090B] sm:text-4xl">
              {sectionContent.resume.heading}
            </h2>
            <p className="mt-3 max-w-2xl text-base text-[#52525B]">
              {sectionContent.resume.description}
            </p>
          </Reveal>

          {developer.hasResumePdf ? (
            <a
              href={developer.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#09090B] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#059669]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download CV</span>
            </a>
          ) : (
            <Link
              href="/contact?inquiry=Job+%2F+Internship+Opportunity"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#09090B] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#059669]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Request CV</span>
            </Link>
          )}
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E4E4E7] bg-white text-[#09090B]">
                <Briefcase className="h-4 w-4 text-[#059669]" aria-hidden="true" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-[#09090B]">
                Work Experience
              </h3>
            </div>
            <div>
              {experiences.map((entry) => (
                <TimelineCard key={entry.title} entry={entry} />
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E4E4E7] bg-white text-[#09090B]">
                <GraduationCap className="h-4 w-4 text-[#059669]" aria-hidden="true" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-[#09090B]">
                Education
              </h3>
            </div>
            <div>
              {education.map((entry) => (
                <TimelineCard key={entry.title} entry={entry} />
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
