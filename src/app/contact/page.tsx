import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";
import { EnquiryForm } from "@/components/home/EnquiryForm";
import { getCompanyInfo } from "@/lib/data";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us | YPR GROUPS",
  description:
    "Contact YPR GROUPS for construction, temple works, stone sculptures, architectural design, real estate, earth movers, finance, or catering enquiries.",
  path: "/contact",
});

export default async function ContactPage() {
  const company = await getCompanyInfo();
  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: "Contact Us", path: "/contact" },
  ];

  const cleanWa = (company.whatsapp_number || "").replace(/[^\d]/g, "");
  const waHref = cleanWa
    ? `https://wa.me/${cleanWa}?text=${encodeURIComponent(
        "Hello YPR GROUPS, I would like to get in touch regarding a project."
      )}`
    : "";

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
              Get in Touch
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#171717] mt-2">
              Contact YPR GROUPS
            </h1>
            <p className="text-base text-[#68645E] max-w-2xl mt-4 leading-relaxed">
              Reach our office for consultations, site visits, project proposals,
              or division-specific enquiries.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#FFFFFF] py-16 sm:py-20 border-b border-[#171717]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Contact Details */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-6">
                <div className="flex items-start gap-4 border-b border-[#171717]/10 pb-6">
                  <MapPin className="h-5 w-5 text-[#4B3828] mt-0.5 shrink-0" />
                  <div>
                    <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#806448] mb-1.5">
                      Registered Office
                    </h2>
                    <p className="text-sm sm:text-base text-[#171717] leading-relaxed">
                      {company.address}
                      {company.city_region ? (
                        <>
                          <br />
                          <span className="text-[#68645E]">{company.city_region}</span>
                        </>
                      ) : null}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 border-b border-[#171717]/10 pb-6">
                  <Phone className="h-5 w-5 text-[#4B3828] mt-0.5 shrink-0" />
                  <div>
                    <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#806448] mb-1.5">
                      Contact Numbers
                    </h2>
                    <p className="text-sm sm:text-base text-[#171717]">
                      {company.phone_primary}
                    </p>
                    {company.phone_secondary && (
                      <p className="text-sm text-[#68645E] mt-1">
                        {company.phone_secondary}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-4 border-b border-[#171717]/10 pb-6">
                  <Mail className="h-5 w-5 text-[#4B3828] mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#806448] mb-1.5">
                      Email
                    </h2>
                    <p className="text-sm sm:text-base text-[#171717] break-words">
                      {company.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="h-5 w-5 text-[#4B3828] mt-0.5 shrink-0" />
                  <div>
                    <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#806448] mb-1.5">
                      Office Hours
                    </h2>
                    <p className="text-sm text-[#68645E]">
                      {company.office_hours}
                    </p>
                  </div>
                </div>
              </div>

              {waHref && (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 bg-[#4B3828] px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#FFFFFF] hover:bg-[#806448] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              )}
            </div>

            {/* General Enquiry Form */}
            <div className="lg:col-span-7 bg-[#F5F2EC] border border-[#171717]/12 p-7 sm:p-10">
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#171717] mb-2">
                Send an Enquiry
              </h2>
              <p className="text-sm text-[#68645E] mb-8">
                Complete the form below and our relevant division coordinator
                will respond promptly.
              </p>
              <EnquiryForm
                enquiryType="general"
                sourcePage="/contact"
                whatsappNumber={company.whatsapp_number}
                submitLabel="Send Enquiry"
              />
            </div>
          </div>
        </div>
      </section>

      {/* GOOGLE MAPS SECTION */}
      <section className="bg-[#F5F2EC] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl font-medium text-[#171717] mb-6">
            Office Location Map
          </h2>
          {company.google_maps_embed_url &&
          company.google_maps_embed_url.startsWith("https://") ? (
            <div className="border border-[#171717]/15 bg-[#FFFFFF] aspect-[16/7] w-full overflow-hidden">
              <iframe
                src={company.google_maps_embed_url}
                title="YPR GROUPS Office Location Map"
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          ) : (
            <div className="border border-[#171717]/15 bg-[#FFFFFF] p-10 text-sm text-[#68645E]">
              [Google Maps Embed URL Placeholder — Add your verified Google Maps
              embed link in the Admin Dashboard under Company Information to
              display an interactive location map.]
            </div>
          )}
        </div>
      </section>
    </>
  );
}
