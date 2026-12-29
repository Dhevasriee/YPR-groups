import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";
import { getCompanyInfo } from "@/lib/data";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { SERVICES } from "@/lib/site-config";

export const revalidate = 60;

export const metadata: Metadata = buildPageMetadata({
  title: "About Us | YPR GROUPS",
  description:
    "Learn about YPR GROUPS — our company profile, vision, mission, leadership, and multi-service capabilities across construction, temple architecture, and infrastructure.",
  path: "/about",
  image: "/images/about-heritage.jpg",
});

export default async function AboutPage() {
  const company = await getCompanyInfo();
  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildBreadcrumbJsonLd(breadcrumbItems)),
        }}
      />

      {/* PAGE HEADER */}
      <section className="bg-[#FFFFFF] border-b border-[#171717]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <Breadcrumbs items={breadcrumbItems} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#806448]">
                  Corporate Profile
                </span>
              </Reveal>
              <Reveal delayMs={60}>
                <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#171717] leading-[1.1]">
                  Building with Structural Discipline &amp; Heritage Respect
                </h1>
              </Reveal>
              <Reveal delayMs={120}>
                <p className="text-base text-[#68645E] leading-relaxed">
                  {company.about_profile}
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-6">
              <Reveal variant="image">
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#171717]/12 bg-[#F5F2EC]">
                  <Image
                    src="/images/about-heritage.jpg"
                    alt="YPR GROUPS leadership and engineering team reviewing blueprints"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* VISION & MISSION */}
      <section className="bg-[#F5F2EC] border-b border-[#171717]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Reveal>
              <div className="bg-[#FFFFFF] border border-[#171717]/12 p-8 sm:p-10 h-full space-y-4">
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#806448]">
                  Our Vision
                </span>
                <h2 className="font-serif text-3xl font-medium text-[#171717]">
                  Long-Term Architectural &amp; Service Integrity
                </h2>
                <p className="text-base text-[#68645E] leading-relaxed">
                  {company.vision}
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={80}>
              <div className="bg-[#FFFFFF] border border-[#171717]/12 p-8 sm:p-10 h-full space-y-4">
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#806448]">
                  Our Mission
                </span>
                <h2 className="font-serif text-3xl font-medium text-[#171717]">
                  Accountable Execution Across Every Division
                </h2>
                <p className="text-base text-[#68645E] leading-relaxed">
                  {company.mission}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FOUNDER INTRODUCTION & EXPERIENCE */}
      <section className="bg-[#FFFFFF] border-b border-[#171717]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-6 space-y-4">
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#806448]">
                  Leadership
                </span>
                <h2 className="font-serif text-3xl font-medium text-[#171717] mt-2">
                  Founder Introduction
                </h2>
              </Reveal>
              <Reveal delayMs={60}>
                <div className="border-l-2 border-[#4B3828] pl-5 py-1 space-y-2">
                  <p className="font-serif text-2xl font-medium text-[#171717]">
                    {company.founder_name}
                  </p>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#806448]">
                    {company.founder_role}
                  </p>
                </div>
              </Reveal>
              <Reveal delayMs={110}>
                <p className="text-base text-[#68645E] leading-relaxed pt-2">
                  {company.founder_bio}
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#806448]">
                  Verified Background
                </span>
                <h2 className="font-serif text-3xl font-medium text-[#171717] mt-2">
                  Experience &amp; Milestones
                </h2>
              </Reveal>
              <Reveal delayMs={70}>
                <div className="bg-[#F5F2EC] border border-[#171717]/12 p-7 space-y-4">
                  <p className="text-sm sm:text-base text-[#68645E] leading-relaxed">
                    {company.experience_summary}
                  </p>
                  <p className="text-xs text-[#68645E]">
                    YPR GROUPS presents only verified project history and
                    leadership milestones maintained by company administrators.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* MULTI-SERVICE CAPABILITY MATRIX */}
      <section className="bg-[#F5F2EC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#806448]">
                Organizational Scope
              </span>
              <h2 className="font-serif text-3xl font-medium text-[#171717] mt-1">
                Our Eight Service Divisions
              </h2>
            </div>
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 bg-[#4B3828] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#FFFFFF] hover:bg-[#806448] transition-colors"
            >
              <span>Get a Quote</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((svc, idx) => (
              <Link
                key={svc.slug}
                href={`/services/${svc.slug}`}
                className="bg-[#FFFFFF] border border-[#171717]/12 p-6 hover:border-[#806448] transition-colors"
              >
                <span className="font-mono text-xs text-[#806448]">
                  0{idx + 1}
                </span>
                <h3 className="font-serif text-xl font-semibold text-[#171717] mt-2">
                  {svc.title}
                </h3>
                <p className="text-xs text-[#68645E] mt-2 leading-relaxed">
                  {svc.shortDescription}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
