import React from "react";
import Link from "next/link";
import {
  Award,
  Briefcase,
  Calendar,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Mail,
} from "lucide-react";
import {
  certificates,
  developer,
  education,
  experiences,
  sectionContent,
  type CertificateEntry,
  type TimelineEntry,
} from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";

function TimelineCard({ entry }: { entry: TimelineEntry }) {
  return (
    <div className="group relative pl-7 pb-6 last:pb-0 sm:pl-8">
      {/* Vertical tracker line */}
      <div className="absolute top-2 bottom-0 left-[11px] w-px bg-[#E4E4E7] group-last:hidden" />

      {/* Node marker */}
      <div className="absolute top-1.5 left-0 flex h-6 w-6 items-center justify-center rounded-full border border-[#E4E4E7] bg-white transition group-hover:border-[#059669]">
        <span className="h-2 w-2 rounded-full bg-[#09090B] transition group-hover:bg-[#059669]" />
      </div>

      <div className="rounded-2xl border border-[#E4E4E7] bg-white p-5 transition duration-300 hover:border-[#09090B]/30 hover:shadow-[0_12px_28px_rgba(9,9,11,0.05)] sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h4 className="font-heading text-base font-semibold text-[#09090B]">
              {entry.title}
            </h4>
            {entry.organization && (
              <p className="mt-0.5 text-sm font-medium text-[#52525B]">
                {entry.organization}
              </p>
            )}
          </div>
          {entry.period && (
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#E4E4E7] bg-[#F6F6F7] px-3 py-1 font-mono text-[11px] font-medium whitespace-nowrap text-[#09090B]">
              <Calendar className="h-3 w-3 text-[#059669]" aria-hidden="true" />
              <span>{entry.period}</span>
            </span>
          )}
        </div>

        {entry.description && (
          <p className="mt-3 text-sm leading-relaxed text-[#52525B]">
            {entry.description}
          </p>
        )}

        {entry.tags && entry.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#E4E4E7] pt-3.5">
            {entry.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-[#E4E4E7] bg-[#F6F6F7] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#09090B]"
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

function CertificateCard({ cert }: { cert: CertificateEntry }) {
  return (
    <div className="rounded-2xl border border-[#E4E4E7] bg-white p-5 transition duration-300 hover:border-[#09090B]/30 hover:shadow-[0_12px_28px_rgba(9,9,11,0.05)] sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#047857]">
          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
          <span>Verified Certificate</span>
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E4E7] bg-[#F6F6F7] px-3 py-1 font-mono text-[11px] font-medium text-[#09090B]">
          <Calendar className="h-3 w-3 text-[#059669]" aria-hidden="true" />
          <span>{cert.issuedDate}</span>
        </span>
      </div>

      <h4 className="mt-3.5 font-heading text-base font-semibold text-[#09090B]">
        {cert.title}
      </h4>
      <p className="mt-1 text-sm font-medium text-[#52525B]">
        {cert.issuer}
        {cert.instructor ? ` · Instructor: ${cert.instructor}` : ""}
      </p>

      <p className="mt-2 font-mono text-[11px] text-[#52525B]">
        Credential ID: <span className="font-semibold text-[#09090B]">{cert.credentialId}</span>
      </p>

      {cert.tags && cert.tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#E4E4E7] pt-3.5">
          {cert.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-[#E4E4E7] bg-[#F6F6F7] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#09090B]"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[#E4E4E7] pt-4">
        <a
          href={cert.pdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#09090B] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#059669]"
        >
          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
          <span>View Certificate (PDF)</span>
        </a>
        <a
          href={cert.verifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#E4E4E7] bg-[#F6F6F7] px-4 py-2 text-xs font-semibold text-[#09090B] transition hover:border-[#09090B] hover:bg-white"
        >
          <span>Verify on Coursera</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

export function ResumeSection() {
  return (
    <section
      id="resume"
      className="border-b border-[#E4E4E7] bg-[#F6F6F7] py-16 text-[#09090B] sm:py-24"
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
              className="inline-flex min-h-[44px] shrink-0 self-start items-center justify-center gap-2 rounded-full bg-[#09090B] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#059669] md:self-auto"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download CV</span>
            </a>
          ) : (
            <Link
              href="/contact?inquiry=Job+%2F+Internship+Opportunity"
              className="inline-flex min-h-[44px] shrink-0 self-start items-center justify-center gap-2 rounded-full bg-[#09090B] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#059669] md:self-auto"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Request CV</span>
            </Link>
          )}
        </div>

        {/* Balanced 2-Column Layout: Left = Education + Certifications, Right = Experience */}
        <div className="mt-12 grid items-start gap-12 lg:grid-cols-2">
          {/* Left Column: Education First + Certifications */}
          <div className="space-y-10">
            <Reveal>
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

            <Reveal delay={0.08}>
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E4E4E7] bg-white text-[#09090B]">
                  <Award className="h-4 w-4 text-[#059669]" aria-hidden="true" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-[#09090B]">
                  Certifications
                </h3>
              </div>
              <div className="space-y-5">
                {certificates.map((cert) => (
                  <CertificateCard key={cert.credentialId} cert={cert} />
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right Column: Experience */}
          <Reveal delay={0.12}>
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E4E4E7] bg-white text-[#09090B]">
                <Briefcase className="h-4 w-4 text-[#059669]" aria-hidden="true" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-[#09090B]">
                Experience
              </h3>
            </div>
            <div>
              {experiences.map((entry) => (
                <TimelineCard key={entry.title} entry={entry} />
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
