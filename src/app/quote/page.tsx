import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";
import { EnquiryForm } from "@/components/home/EnquiryForm";
import { getCompanyInfo } from "@/lib/data";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = buildPageMetadata({
  title: "Request a Quotation | Get a Quote | YPR GROUPS",
  description:
    "Request a project quotation from YPR GROUPS for building construction, temple works, stone sculptures, architectural design, real estate, earth movers, finance, or catering.",
  path: "/quote",
});

export default async function QuotePage() {
  const company = await getCompanyInfo();
  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: "Get a Quote", path: "/quote" },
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
              Project Estimation
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#171717] mt-2">
              Request a Formal Quotation
            </h1>
            <p className="text-base text-[#68645E] max-w-2xl mt-4 leading-relaxed">
              Provide your project scope, location, and timeline below. Our
              estimating and division leads review every request carefully to
              prepare an accurate consultation.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#F5F2EC] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="bg-[#FFFFFF] border border-[#171717]/12 p-7 sm:p-12">
            <EnquiryForm
              enquiryType="quotation"
              sourcePage="/quote"
              whatsappNumber={company.whatsapp_number}
              showBudgetAndTimeline={true}
              submitLabel="Submit Quotation Request"
            />
          </div>
        </div>
      </section>
    </>
  );
}
