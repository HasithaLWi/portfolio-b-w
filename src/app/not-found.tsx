import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-white px-4 pt-24 pb-20 text-center text-[#09090B]">
      <div className="max-w-md">
        <p className="font-mono text-xs font-semibold tracking-[0.24em] text-[#059669] uppercase">
          404 // NOT FOUND
        </p>
        <h1 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#09090B] sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#52525B]">
          The page or case study you requested does not exist or may have moved.
        </p>
        <Link
          href="/"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#09090B] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#059669]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
      </div>
    </section>
  );
}
