import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { getCompanyInfo } from "@/lib/data";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy | YPR GROUPS",
  description: "Privacy Policy and enquiry data handling practices of YPR GROUPS.",
  path: "/privacy-policy",
});

export default async function PrivacyPolicyPage() {
  const company = await getCompanyInfo();
  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: "Privacy Policy", path: "/privacy-policy" },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildBreadcrumbJsonLd(breadcrumbItems)),
        }}
      />

      <section className="bg-[#FFFFFF] py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <Breadcrumbs items={breadcrumbItems} />

          <div className="space-y-3 border-b border-[#171717]/10 pb-8">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#806448]">
              Legal &amp; Compliance
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#171717]">
              Privacy Policy
            </h1>
          </div>

          <div className="space-y-6 text-sm sm:text-base text-[#68645E] leading-relaxed">
            <p>
              {company.company_name} respects the privacy of visitors and
              prospective clients who submit enquiries or quotation requests on
              this website.
            </p>
            <h2 className="font-serif text-2xl font-medium text-[#171717] pt-2">
              1. Information We Collect
            </h2>
            <p>
              When you submit a contact, service, or quotation form, we collect
              only the information you voluntarily provide—such as your name,
              phone number, email address, project location, and project scope
              details.
            </p>
            <h2 className="font-serif text-2xl font-medium text-[#171717] pt-2">
              2. How We Use Information
            </h2>
            <p>
              Submitted enquiry information is stored securely and used solely
              to respond to your consultation or quotation request, coordinate
              site visits, and deliver requested services. We do not sell or
              rent client contact details to third parties.
            </p>
            <h2 className="font-serif text-2xl font-medium text-[#171717] pt-2">
              3. Data Security &amp; Retention
            </h2>
            <p>
              Access to enquiry records is restricted to authorized YPR GROUPS
              administrators through authenticated session controls.
            </p>
            <h2 className="font-serif text-2xl font-medium text-[#171717] pt-2">
              4. Contact
            </h2>
            <p>
              For questions regarding your submitted information or to request
              deletion of an enquiry record, contact {company.email}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
