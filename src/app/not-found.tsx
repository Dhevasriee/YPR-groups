import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-[#FFFFFF] py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center space-y-6">
        <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#806448]">
          404 &mdash; Page Not Found
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#171717]">
          The Requested Page Could Not Be Located
        </h1>
        <p className="text-sm sm:text-base text-[#68645E] max-w-lg mx-auto">
          The page you are looking for may have been moved or is unavailable.
          Return to the YPR GROUPS corporate homepage or browse our eight
          service divisions.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-[#4B3828] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FFFFFF] hover:bg-[#806448] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/contact"
            className="border border-[#171717]/20 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#171717] hover:bg-[#F5F2EC] transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
