import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, MapPin, MessageCircle } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";
import { EnquiryForm } from "@/components/home/EnquiryForm";
import {
  getCompanyInfo,
  getProjectsForService,
  getServiceRecordBySlug,
  getServices,
} from "@/lib/data";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildServiceJsonLd,
} from "@/lib/seo";
import { SERVICES } from "@/lib/site-config";

export const revalidate = 60;

export async function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceRecordBySlug(slug);
  const staticDef = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return {
      title: "Service Not Found | YPR GROUPS",
    };
  }

  return buildPageMetadata({
    title: service.seo_title || `${service.title} | YPR GROUPS`,
    description: service.seo_description || service.short_description,
    path: `/services/${service.slug}`,
    image: service.hero_image_url,
    keywords: staticDef?.keywords || [],
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [service, company, allServices] = await Promise.all([
    getServiceRecordBySlug(slug),
    getCompanyInfo(),
    getServices(),
  ]);

  if (!service) {
    notFound();
  }

  const relatedProjects = await getProjectsForService(service.slug, service.title);
  const otherServices = allServices
    .filter((s) => s.slug !== service.slug)
    .slice(0, 4);

  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/#services" },
    { name: service.title, path: `/services/${service.slug}` },
  ];

  const cleanWa = (company.whatsapp_number || "").replace(/[^\d]/g, "");
  const waHref = cleanWa
    ? `https://wa.me/${cleanWa}?text=${encodeURIComponent(
        `Hello YPR GROUPS, I am interested in ${service.title}.`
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildServiceJsonLd(service)),
        }}
      />

      {/* HERO SECTION */}
      <section className="bg-[#FFFFFF] border-b border-[#171717]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-20">
          <Breadcrumbs items={breadcrumbItems} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5 sm:space-y-6">
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#806448]">
                  YPR GROUPS &mdash; Specialized Division
                </span>
              </Reveal>
              <Reveal delayMs={50}>
                <h1 className="font-serif text-3xl sm:text-5xl font-medium text-[#171717] leading-[1.1]">
                  {service.title}
                </h1>
              </Reveal>
              <Reveal delayMs={80}>
                <p className="text-sm sm:text-lg font-medium text-[#4B3828]">
                  {service.tagline}
                </p>
              </Reveal>
              <Reveal delayMs={110}>
                <p className="text-sm sm:text-base text-[#68645E] leading-relaxed">
                  {service.overview}
                </p>
              </Reveal>
              <Reveal delayMs={140}>
                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
                  <a
                    href="#service-enquiry"
                    className="inline-flex items-center justify-center gap-2 bg-[#4B3828] px-6 sm:px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FFFFFF] hover:bg-[#806448] transition-colors"
                  >
                    <span>Enquire for This Service</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  {waHref && (
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 border border-[#4B3828]/40 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#4B3828] hover:bg-[#F5F2EC] transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>WhatsApp Consultation</span>
                    </a>
                  )}
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal variant="image">
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#171717]/12 bg-[#F5F2EC]">
                  <Image
                    src={service.hero_image_url}
                    alt={service.hero_image_alt || service.title}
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

      {/* DETAILED DESCRIPTION & OFFERINGS */}
      <section className="bg-[#F5F2EC] border-b border-[#171717]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 space-y-6">
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#806448]">
                  Scope &amp; Methodology
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#171717] mt-2">
                  Detailed Service Overview
                </h2>
              </Reveal>
              <div className="space-y-5">
                {service.detailed_description.map((paragraph, i) => (
                  <Reveal key={i} delayMs={i * 60}>
                    <p className="text-base text-[#68645E] leading-relaxed">
                      {paragraph}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <Reveal>
                <div className="bg-[#FFFFFF] border border-[#171717]/12 p-8">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#806448]">
                    Core Offerings
                  </span>
                  <h3 className="font-serif text-2xl font-medium text-[#171717] mt-2 mb-6">
                    What We Deliver
                  </h3>
                  <ul className="space-y-4">
                    {service.offerings.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm text-[#171717] leading-relaxed border-b border-[#171717]/8 pb-3 last:border-b-0 last:pb-0"
                      >
                        <Check
                          className="h-4 w-4 text-[#4B3828] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* KEY BENEFITS */}
      <section className="bg-[#FFFFFF] border-b border-[#171717]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <Reveal>
            <div className="max-w-2xl mb-12 space-y-2">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#806448]">
                Execution Standards
              </span>
              <h2 className="font-serif text-3xl font-medium text-[#171717]">
                Key Advantages of Working With YPR GROUPS
              </h2>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.benefits.map((benefit, idx) => (
              <Reveal key={idx} delayMs={idx * 70}>
                <div className="border border-[#171717]/12 p-7 h-full bg-[#FFFFFF]">
                  <span className="font-mono text-xs tracking-[0.2em] text-[#806448]">
                    0{idx + 1}
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-[#171717] mt-3 mb-2.5">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-[#68645E] leading-relaxed">
                    {benefit.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* RELATED PROJECTS */}
      <section className="bg-[#F5F2EC] border-b border-[#171717]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#806448]">
                Portfolio
              </span>
              <h2 className="font-serif text-3xl font-medium text-[#171717] mt-1">
                Related Projects
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#4B3828] border-b border-[#4B3828] pb-1"
            >
              <span>Browse All Projects</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {relatedProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProjects.map((project) => (
                <article
                  key={project.id}
                  className="bg-[#FFFFFF] border border-[#171717]/12 flex flex-col"
                >
                  <Link
                    href={`/projects/${project.slug}`}
                    className="relative aspect-[16/10] w-full overflow-hidden block bg-[#F5F2EC]"
                  >
                    <Image
                      src={project.cover_image_url || service.hero_image_url}
                      alt={project.cover_image_alt || project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </Link>
                  <div className="p-6 space-y-2.5">
                    <span className="text-[11px] uppercase tracking-[0.16em] text-[#806448] font-semibold">
                      {project.status}
                    </span>
                    <h3 className="font-serif text-xl font-medium text-[#171717]">
                      <Link href={`/projects/${project.slug}`}>
                        {project.title}
                      </Link>
                    </h3>
                    {project.location && (
                      <p className="inline-flex items-center gap-1 text-xs text-[#68645E]">
                        <MapPin className="h-3.5 w-3.5 text-[#806448]" />
                        {project.location}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="bg-[#FFFFFF] border border-[#171717]/12 p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <p className="text-sm text-[#68645E] max-w-2xl">
                Projects tagged under{" "}
                <strong className="text-[#171717] font-medium">
                  {service.title}
                </strong>{" "}
                in the Admin Dashboard will appear here automatically. You can also
                inspect visual work in our Gallery.
              </p>
              <Link
                href="/gallery"
                className="shrink-0 border border-[#4B3828] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#4B3828] hover:bg-[#4B3828] hover:text-[#FFFFFF] transition-colors"
              >
                View Gallery
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* SERVICE ENQUIRY FORM */}
      <section id="service-enquiry" className="bg-[#FFFFFF] border-b border-[#171717]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-5">
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#806448]">
                  Direct Consultation
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#171717] mt-2">
                  Enquire About {service.title}
                </h2>
              </Reveal>
              <Reveal delayMs={80}>
                <p className="text-sm sm:text-base text-[#68645E] leading-relaxed">
                  Share your project site details, scope, and timeline. Our team
                  reviews every submission directly and responds with structured
                  next steps.
                </p>
              </Reveal>
              <div className="border-t border-[#171717]/10 pt-5 space-y-2 text-sm text-[#68645E]">
                <p>
                  <strong className="text-[#171717] font-medium">Phone:</strong>{" "}
                  {company.phone_primary}
                </p>
                <p>
                  <strong className="text-[#171717] font-medium">Email:</strong>{" "}
                  {company.email}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#F5F2EC] border border-[#171717]/12 p-7 sm:p-10">
              <EnquiryForm
                enquiryType="service"
                defaultService={service.title}
                sourcePage={`/services/${service.slug}`}
                whatsappNumber={company.whatsapp_number}
                showBudgetAndTimeline={true}
                submitLabel="Submit Service Enquiry"
              />
            </div>
          </div>
        </div>
      </section>

      {/* EXPLORE OTHER DIVISIONS */}
      <section className="bg-[#F5F2EC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-serif text-2xl font-medium text-[#171717]">
              Other YPR GROUPS Divisions
            </h2>
            <Link
              href="/#services"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-[#4B3828]"
            >
              All 8 Services
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                href={`/services/${other.slug}`}
                className="bg-[#FFFFFF] border border-[#171717]/12 p-5 hover:border-[#806448] transition-colors group"
              >
                <h3 className="font-serif text-lg font-semibold text-[#171717] group-hover:text-[#4B3828]">
                  {other.title}
                </h3>
                <p className="text-xs text-[#68645E] mt-1.5 line-clamp-2">
                  {other.short_description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
