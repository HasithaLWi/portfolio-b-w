import type { Metadata } from "next";
import React, { Suspense } from "react";
import { ArrowUpRight, Clock, Mail, MapPin } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContactForm } from "@/components/forms/ContactForm";
import { CopyEmailButton } from "@/components/forms/CopyEmailButton";
import { developer, sectionContent } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Hasitha Wijesinghe for full-stack web apps, mobile apps, desktop systems, or software engineering roles.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow={sectionContent.contact.eyebrow}
        title={sectionContent.contact.heading}
        description={sectionContent.contact.description}
        breadcrumbs={[{ label: "Contact" }]}
      />

      <section className="border-b border-[#E4E4E7] bg-white py-14 text-[#09090B] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left Direct Channels */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-[#E4E4E7] bg-[#F6F6F7] p-6 sm:p-7">
                <h2 className="font-heading text-xl font-bold text-[#09090B]">
                  Direct Communication
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                  Prefer reaching out directly? Send an email anytime or connect on GitHub and LinkedIn.
                </p>

                <dl className="mt-6 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Mail
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <dt className="font-semibold text-[#09090B]">Email</dt>
                      <dd className="mt-0.5">
                        <a
                          href={`mailto:${developer.email}`}
                          className="break-all text-[#52525B] underline underline-offset-4 hover:text-[#09090B]"
                        >
                          {developer.email}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <GitHubIcon
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#09090B]"
                    />
                    <div>
                      <dt className="font-semibold text-[#09090B]">GitHub</dt>
                      <dd className="mt-0.5">
                        <a
                          href={developer.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#52525B] underline underline-offset-4 hover:text-[#09090B]"
                        >
                          <span>{developer.githubHandle}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <LinkedInIcon
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#09090B]"
                    />
                    <div>
                      <dt className="font-semibold text-[#09090B]">LinkedIn</dt>
                      <dd className="mt-0.5">
                        <a
                          href={developer.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#52525B] underline underline-offset-4 hover:text-[#09090B]"
                        >
                          <span>{developer.name}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#09090B]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-semibold text-[#09090B]">Location</dt>
                      <dd className="mt-0.5 text-[#52525B]">{developer.location}</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#09090B]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-semibold text-[#09090B]">Response Time</dt>
                      <dd className="mt-0.5 text-[#52525B]">{developer.responseSla}</dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#E4E4E7] pt-5">
                  <a
                    href={`mailto:${developer.email}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#09090B] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#059669]"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open Email App</span>
                  </a>
                  <CopyEmailButton email={developer.email} />
                </div>
              </div>

              {/* Availability Dark Accent Card */}
              <div className="rounded-2xl border border-[#09090B] bg-[#09090B] p-6 text-white sm:p-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] font-semibold text-[#10B981] uppercase">
                  <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                  <span>{developer.statusText}</span>
                </div>
                <h3 className="mt-4 font-heading text-lg font-semibold text-white">
                  Current Availability
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {developer.availabilityDetail}
                </p>
              </div>
            </div>

            {/* Right Interactive Contact Form */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="h-96 rounded-2xl border border-[#E4E4E7] bg-[#F6F6F7] p-8 text-sm text-[#52525B]">
                    Loading contact form...
                  </div>
                }
              >
                <ContactForm
                  inquiryTypes={sectionContent.contact.inquiryTypes}
                  recipientEmail={developer.email}
                />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
