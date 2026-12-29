import type { Metadata } from "next";
import Link from "next/link";
import { Star } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";
import { getTestimonials } from "@/lib/data";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = buildPageMetadata({
  title: "Client Testimonials | YPR GROUPS",
  description:
    "Read verified client feedback and project testimonials for YPR GROUPS across construction, temple works, stone sculptures, and allied services.",
  path: "/testimonials",
});

export default async function TestimonialsPage() {
  const testimonials = await getTestimonials(false);
  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: "Testimonials", path: "/testimonials" },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildBreadcrumbJsonLd(breadcrumbItems)),
        }}
      />

      <section className="bg-[#FFFFFF] border-b border-[#171717]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <Breadcrumbs items={breadcrumbItems} />
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#806448]">
              Client Endorsements
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#171717] mt-2">
              Testimonials
            </h1>
            <p className="text-base text-[#68645E] max-w-2xl mt-4 leading-relaxed">
              Genuine feedback supplied by clients who have partnered with YPR
              GROUPS across residential, commercial, temple, and service
              engagements.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#F5F2EC] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {testimonials.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {testimonials.map((review, idx) => (
                <Reveal key={review.id} delayMs={idx * 60}>
                  <blockquote className="bg-[#FFFFFF] border border-[#171717]/12 p-8 h-full flex flex-col justify-between gap-6">
                    <div className="space-y-4">
                      <div
                        className="flex items-center gap-1 text-[#806448]"
                        aria-label={`Rated ${review.rating} out of 5`}
                      >
                        {Array.from({ length: review.rating }).map((_, i) => (
                          <Star
                            key={i}
                            className="h-3.5 w-3.5 fill-current"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <p className="text-sm sm:text-base text-[#171717] leading-relaxed">
                        &ldquo;{review.quote}&rdquo;
                      </p>
                    </div>
                    <footer className="pt-4 border-t border-[#171717]/10">
                      <div className="font-serif text-lg font-semibold text-[#171717]">
                        {review.client_name}
                      </div>
                      {(review.client_role || review.location) && (
                        <div className="text-xs text-[#68645E] mt-0.5">
                          {[review.client_role, review.location]
                            .filter(Boolean)
                            .join(" • ")}
                        </div>
                      )}
                    </footer>
                  </blockquote>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="bg-[#FFFFFF] border border-[#171717]/12 p-10 space-y-4">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#806448]">
                Authentic Client Reviews Only
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#171717]">
                Client Reviews Managed via Admin Dashboard
              </h2>
              <p className="text-sm sm:text-base text-[#68645E] max-w-2xl leading-relaxed">
                YPR GROUPS does not display fabricated reviews. Verified customer
                feedback added through the Admin Dashboard will be published
                here with optional project references.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="bg-[#4B3828] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFFFFF] hover:bg-[#806448] transition-colors"
                >
                  Contact Our Team
                </Link>
                <Link
                  href="/admin"
                  className="border border-[#4B3828] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#4B3828] hover:bg-[#4B3828] hover:text-[#FFFFFF] transition-colors"
                >
                  Admin Portal
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
