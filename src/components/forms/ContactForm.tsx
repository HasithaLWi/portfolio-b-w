"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, Check, CheckCircle2, Copy, Mail, RotateCcw } from "lucide-react";

interface ContactFormProps {
  inquiryTypes: readonly string[];
  recipientEmail: string;
}

export function ContactForm({
  inquiryTypes,
  recipientEmail,
}: ContactFormProps) {
  const searchParams = useSearchParams();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [inquiryType, setInquiryType] = useState(() => {
    const param = searchParams.get("inquiry");
    if (param) {
      const found = inquiryTypes.find(
        (item) => item.toLowerCase() === param.toLowerCase()
      );
      if (found) return found;
    }
    return inquiryTypes[0] ?? "Full-Stack Web Project";
  });
  const [message, setMessage] = useState(() => {
    const project = searchParams.get("project");
    if (project) return `Hi Hasitha, I'd like to discuss a project similar to ${project}. `;
    return "";
  });
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const summaryText = `Name: ${name}\nEmail: ${email}\nInquiry Type: ${inquiryType}\n\nDetails:\n${message}`;
  const mailtoHref = `mailto:${recipientEmail}?subject=${encodeURIComponent(
    `[${inquiryType}] Message from ${name || "Portfolio Visitor"}`
  )}&body=${encodeURIComponent(summaryText)}`;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (message.trim().length < 10) {
      setError("Please share at least a short description of your project or inquiry.");
      return;
    }

    setSubmitted(true);
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      // Clipboard blocked in restricted browser contexts
    }
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-[#E4E4E7] bg-[#F6F6F7] p-7 sm:p-9">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#09090B] text-[#10B981]">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="mt-5 font-heading text-2xl font-bold text-[#09090B]">
          Message Ready to Send
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
          Thanks, <strong className="text-[#09090B]">{name}</strong>. Click below to open your email app pre-filled to{" "}
          <span className="font-mono text-[#09090B]">{recipientEmail}</span>, or copy the formatted summary.
        </p>

        <div className="mt-6 space-y-2 rounded-xl border border-[#E4E4E7] bg-white p-4 text-xs text-[#52525B]">
          <div>
            <span className="font-semibold text-[#09090B]">Topic:</span> {inquiryType}
          </div>
          <div>
            <span className="font-semibold text-[#09090B]">Reply To:</span> {email}
          </div>
          <div className="line-clamp-3">
            <span className="font-semibold text-[#09090B]">Message:</span> {message}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={mailtoHref}
            className="inline-flex items-center gap-2 rounded-full bg-[#09090B] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#059669]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Send via Email App</span>
          </a>

          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E4E4E7] bg-white px-5 py-3 text-sm font-medium text-[#09090B] transition hover:border-[#09090B]"
          >
            {copiedSummary ? (
              <>
                <Check className="h-4 w-4 text-[#059669]" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Copy Message</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E4E4E7] bg-white px-5 py-3 text-sm font-medium text-[#52525B] transition hover:text-[#09090B]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Edit</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-2xl border border-[#E4E4E7] bg-[#F6F6F7] p-6 sm:p-8"
    >
      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
        >
          {error}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block font-mono text-xs font-semibold tracking-wider text-[#09090B] uppercase"
          >
            Your Name
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            required
            className="mt-2 w-full rounded-xl border border-[#E4E4E7] bg-white px-4 py-3 text-base text-[#09090B] placeholder:text-zinc-400 focus:border-[#09090B] focus:outline-none sm:text-sm"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block font-mono text-xs font-semibold tracking-wider text-[#09090B] uppercase"
          >
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
            className="mt-2 w-full rounded-xl border border-[#E4E4E7] bg-white px-4 py-3 text-base text-[#09090B] placeholder:text-zinc-400 focus:border-[#09090B] focus:outline-none sm:text-sm"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-topic"
          className="block font-mono text-xs font-semibold tracking-wider text-[#09090B] uppercase"
        >
          Inquiry Topic
        </label>
        <select
          id="contact-topic"
          value={inquiryType}
          onChange={(e) => setInquiryType(e.target.value)}
          className="mt-2 w-full rounded-xl border border-[#E4E4E7] bg-white px-4 py-3 text-base text-[#09090B] focus:border-[#09090B] focus:outline-none sm:text-sm"
        >
          {inquiryTypes.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block font-mono text-xs font-semibold tracking-wider text-[#09090B] uppercase"
        >
          Project or Inquiry Details
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me about what you're building, timeline, role, or technical goals..."
          required
          className="mt-2 w-full rounded-xl border border-[#E4E4E7] bg-white px-4 py-3 text-base text-[#09090B] placeholder:text-zinc-400 focus:border-[#09090B] focus:outline-none sm:text-sm"
        />
      </div>

      <button
        type="submit"
        className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#09090B] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#059669] sm:w-auto"
      >
        <span>Prepare Message</span>
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </form>
  );
}
