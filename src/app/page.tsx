import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin, Check, MessageCircle } from "lucide-react";
import { CinematicIntro } from "@/components/home/CinematicIntro";
import { Reveal } from "@/components/ui/Reveal";
import {
  getCompanyInfo,
  getProjects,
  getServices,
  getTestimonials,
} from "@/lib/data";

export const revalidate = 60;

const VERIFIED_STRENGTHS = [
  {
    number: "01",
    title: "Multi-Disciplinary Integration",
    description:
      "Eight coordinated divisions spanning civil construction, temple architecture, stone sculpting, architectural planning, real estate, earthmoving, finance facilitation, and hospitality.",
  },
  {
    number: "02",
    title: "Structured Site Supervision",
    description:
      "Clear stage-wise material specifications, disciplined engineering coordination, and direct accountability from excavation through handover.",
  },
  {
    number: "03",
    title: "Traditional & Modern Craft",
    description:
      "Equally fluent in contemporary reinforced-concrete building structures and traditional stone temple architecture guided by experienced artisans.",
  },
  {
    number: "04",
    title: "Transparent Client Communication",
    description:
      "Straightforward scope definition, documented schedules, and dedicated consultation without hidden commitments or inflated claims.",
  },
];

export default async function HomePage() {
  const [company, services, allProjects, testimonials] = await Promise.all([
    getCompanyInfo(),
    getServices(),
    getProjects({ limit: 6 }),
    getTestimonials(false),
  ]);

  const featuredProjects =
    allProjects.filter((p) => p.is_featured).slice(0, 3).length > 0
      ? allProjects.filter((p) => p.is_featured).slice(0, 3)
      : allProjects.slice(0, 3);

  const displayedTestimonials =
    testimonials.filter((t) => t.is_featured).slice(0, 3).length > 0
      ? testimonials.filter((t) => t.is_featured).slice(0, 3)
      : testimonials.slice(0, 3);

  const cleanWa = (company.whatsapp_number || "").replace(/[^\d]/g, "");
  const waHref = cleanWa
    ? `https://wa.me/${cleanWa}?text=${encodeURIComponent(
        "Hello YPR GROUPS, I would like to discuss a project requirement."
      )}`
    : "";

  return (
    <>
      {/* 1. CINEMATIC SCROLL SEQUENCE + WELCOME SCREEN */}
      <CinematicIntro />

      {/* 2. CORPORATE HERO SECTION */}
      <section
        id="homepage-hero"
        className="bg-[#FFFFFF] border-b border-[#171717]/10 scroll-mt-16 sm:scroll-mt-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5 sm:space-y-7">
              <Reveal>
                <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] sm:tracking-[0.24em] text-[#806448]">
                  {company.company_name} &mdash; Corporate Overview
                </p>
              </Reveal>
              <Reveal delayMs={60}>
                <h1 className="font-serif text-[2rem] sm:text-5xl lg:text-[3.5rem] font-medium tracking-tight text-[#171717] leading-[1.1]">
                  Engineering Enduring Spaces &amp; Multi-Service Excellence
                </h1>
              </Reveal>
              <Reveal delayMs={100}>
                <p className="text-sm sm:text-lg text-[#68645E] leading-relaxed max-w-xl">
                  {company.short_description}
                </p>
              </Reveal>
              <Reveal delayMs={140}>
                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
                  <Link
                    href="/quote"
                    className="inline-flex items-center justify-center gap-2.5 bg-[#4B3828] px-6 sm:px-7 py-3.5 sm:py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#FFFFFF] hover:bg-[#806448] transition-colors"
                  >
                    <span>Request a Quotation</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/#services"
                    className="inline-flex items-center justify-center gap-2 border border-[#171717]/25 px-6 sm:px-7 py-3.5 sm:py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#171717] hover:border-[#4B3828] hover:bg-[#F5F2EC] transition-colors"
                  >
                    <span>Explore Divisions</span>
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal variant="image">
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#171717]/12 bg-[#F5F2EC]">
                  <Image
                    src="/images/hero-corporate.jpg"
                    alt="YPR GROUPS modern limestone, glass, and timber commercial architecture"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. COMPANY INTRODUCTION */}
      <section className="bg-[#F5F2EC] border-b border-[#171717]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <Reveal variant="image">
                <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#171717]/12 bg-[#FFFFFF]">
                  <Image
                    src="/images/about-heritage.jpg"
                    alt="YPR GROUPS architect and civil engineer reviewing structural blueprints on site"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#806448]">
                  About YPR GROUPS
                </span>
              </Reveal>
              <Reveal delayMs={70}>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-medium text-[#171717] leading-[1.14]">
                  One Accountable Organization Across Eight Essential Disciplines
                </h2>
              </Reveal>
              <Reveal delayMs={130}>
                <p className="text-base text-[#68645E] leading-relaxed">
                  {company.about_profile}
                </p>
              </Reveal>
              <Reveal delayMs={170}>
                <p className="text-sm text-[#68645E] leading-relaxed border-l-2 border-[#806448] pl-4">
                  {company.mission}
                </p>
              </Reveal>
              <Reveal delayMs={210}>
                <div className="pt-2">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#4B3828] border-b border-[#4B3828] pb-1 hover:text-[#806448] hover:border-[#806448] transition-colors"
                  >
                    <span>Read Our Corporate Profile</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SERVICES OVERVIEW (ALL 8 SERVICES) */}
      <section id="services" className="bg-[#FFFFFF] border-b border-[#171717]/10 scroll-mt-16 sm:scroll-mt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-28">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-10 sm:mb-14">
            <div className="max-w-2xl space-y-3">
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#806448]">
                  Our Core Divisions
                </span>
              </Reveal>
              <Reveal delayMs={60}>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#171717] leading-[1.12]">
                  Specialized Services Under One Roof
                </h2>
              </Reveal>
            </div>
            <Reveal delayMs={100}>
              <p className="text-sm text-[#68645E] max-w-md leading-relaxed">
                Select any division below to explore dedicated capabilities, scope
                of work, and project enquiry options.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <Reveal key={service.slug} delayMs={(index % 4) * 60}>
                <article className="group h-full flex flex-col border border-[#171717]/12 bg-[#FFFFFF] transition-colors duration-300 hover:border-[#806448]">
                  <Link
                    href={`/services/${service.slug}`}
                    className="relative aspect-[16/10] w-full overflow-hidden bg-[#F5F2EC] block"
                  >
                    <Image
                      src={service.hero_image_url}
                      alt={service.hero_image_alt || service.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </Link>
                  <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                    <div className="space-y-2.5">
                      <span className="text-[11px] font-mono tracking-[0.18em] text-[#806448]">
                        0{index + 1}
                      </span>
                      <h3 className="font-serif text-xl font-semibold text-[#171717] group-hover:text-[#4B3828] transition-colors">
                        <Link href={`/services/${service.slug}`}>
                          {service.title}
                        </Link>
                      </h3>
                      <p className="text-sm text-[#68645E] leading-relaxed">
                        {service.short_description}
                      </p>
                    </div>

                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center justify-between pt-4 border-t border-[#171717]/10 text-xs font-semibold uppercase tracking-[0.16em] text-[#4B3828] group-hover:text-[#806448] transition-colors"
                    >
                      <span>Explore More</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FEATURED PROJECTS */}
      <section className="bg-[#F5F2EC] border-b border-[#171717]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div className="space-y-3">
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#806448]">
                  Selected Portfolio
                </span>
              </Reveal>
              <Reveal delayMs={60}>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#171717]">
                  Featured Projects
                </h2>
              </Reveal>
            </div>
            <Reveal delayMs={100}>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#4B3828] border-b border-[#4B3828] pb-1 hover:text-[#806448] hover:border-[#806448] transition-colors"
              >
                <span>View All Projects</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          {featuredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {featuredProjects.map((project, idx) => (
                <Reveal key={project.id} delayMs={idx * 70}>
                  <article className="group bg-[#FFFFFF] border border-[#171717]/12 flex flex-col h-full">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="relative aspect-[16/10] w-full overflow-hidden bg-[#F5F2EC] block"
                    >
                      <Image
                        src={
                          project.cover_image_url ||
                          "/images/services/construction-building.jpg"
                        }
                        alt={project.cover_image_alt || project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </Link>
                    <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.16em]">
                          <span className="text-[#806448] font-semibold">
                            {project.category}
                          </span>
                          <span className="border border-[#4B3828]/30 px-2.5 py-0.5 text-[#4B3828]">
                            {project.status}
                          </span>
                        </div>
                        <h3 className="font-serif text-2xl font-medium text-[#171717] group-hover:text-[#4B3828] transition-colors">
                          <Link href={`/projects/${project.slug}`}>
                            {project.title}
                          </Link>
                        </h3>
                        {project.location && (
                          <p className="inline-flex items-center gap-1.5 text-xs text-[#68645E]">
                            <MapPin className="h-3.5 w-3.5 text-[#806448]" aria-hidden="true" />
                            <span>{project.location}</span>
                          </p>
                        )}
                      </div>
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#4B3828] hover:text-[#806448] pt-3 border-t border-[#171717]/10"
                      >
                        <span>View Project</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal>
              <div className="bg-[#FFFFFF] border border-[#171717]/12 p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#806448]">
                    Verified Project Portfolio
                  </p>
                  <h3 className="font-serif text-2xl font-medium text-[#171717]">
                    Completed &amp; Ongoing Projects Managed via Admin Portal
                  </h3>
                  <p className="text-sm text-[#68645E] leading-relaxed">
                    To ensure complete accuracy, only verified completed and ongoing
                    projects published through the YPR GROUPS Admin Dashboard appear
                    in this showcase.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 shrink-0">
                  <Link
                    href="/projects"
                    className="border border-[#4B3828] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#4B3828] hover:bg-[#4B3828] hover:text-[#FFFFFF] transition-colors"
                  >
                    Projects Directory
                  </Link>
                  <Link
                    href="/admin"
                    className="bg-[#4B3828] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFFFFF] hover:bg-[#806448] transition-colors"
                  >
                    Admin Dashboard
                  </Link>
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* 6. WHY CHOOSE US */}
      <section className="bg-[#FFFFFF] border-b border-[#171717]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-4">
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#806448]">
                  Our Commitment
                </span>
              </Reveal>
              <Reveal delayMs={60}>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#171717] leading-[1.15]">
                  Why Clients Partner With YPR GROUPS
                </h2>
              </Reveal>
              <Reveal delayMs={120}>
                <p className="text-sm text-[#68645E] leading-relaxed">
                  Built on steady operational principles—clear scope, skilled teams,
                  and direct responsibility across every phase of delivery.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {VERIFIED_STRENGTHS.map((item, idx) => (
                <Reveal key={item.number} delayMs={idx * 70}>
                  <div className="border border-[#171717]/12 p-7 h-full bg-[#FFFFFF] hover:border-[#806448] transition-colors">
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-xs tracking-[0.2em] text-[#806448]">
                        {item.number}
                      </span>
                      <Check className="h-4 w-4 text-[#4B3828]" aria-hidden="true" />
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-[#171717] mb-2.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#68645E] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. CLIENT TESTIMONIALS */}
      <section className="bg-[#F5F2EC] border-b border-[#171717]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div className="space-y-3">
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#806448]">
                  Client Voices
                </span>
              </Reveal>
              <Reveal delayMs={60}>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#171717]">
                  Client Testimonials
                </h2>
              </Reveal>
            </div>
            <Reveal delayMs={100}>
              <Link
                href="/testimonials"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#4B3828] border-b border-[#4B3828] pb-1 hover:text-[#806448] hover:border-[#806448] transition-colors"
              >
                <span>All Testimonials</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          {displayedTestimonials.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {displayedTestimonials.map((review, idx) => (
                <Reveal key={review.id} delayMs={idx * 70}>
                  <blockquote className="bg-[#FFFFFF] border border-[#171717]/12 p-8 h-full flex flex-col justify-between gap-6">
                    <p className="text-sm sm:text-base text-[#171717] leading-relaxed">
                      &ldquo;{review.quote}&rdquo;
                    </p>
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
            <Reveal>
              <div className="bg-[#FFFFFF] border border-[#171717]/12 p-8 sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#806448] mb-2">
                  Verified Customer Feedback
                </p>
                <p className="text-sm sm:text-base text-[#68645E] max-w-2xl leading-relaxed">
                  YPR GROUPS publishes only genuine customer reviews supplied by
                  verified project clients. Client feedback added in the Admin
                  Dashboard appears here automatically.
                </p>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* 8. FINAL ENQUIRY CTA SECTION */}
      <section className="bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <Reveal>
            <div className="border border-[#4B3828]/25 bg-[#F5F2EC] p-6 sm:p-12 lg:p-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8 lg:gap-10">
              <div className="space-y-3 sm:space-y-4 max-w-2xl">
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#806448]">
                  Start a Conversation
                </span>
                <h2 className="font-serif text-2xl sm:text-4xl lg:text-[2.75rem] font-medium text-[#171717] leading-[1.15]">
                  Planning a Construction, Temple, Design, or Infrastructure Project?
                </h2>
                <p className="text-sm sm:text-base text-[#68645E] leading-relaxed">
                  Share your requirements with YPR GROUPS for a structured consultation
                  or formal project quotation across any of our eight divisions.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 shrink-0">
                <Link
                  href="/quote"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#4B3828] px-7 py-3.5 sm:py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#FFFFFF] hover:bg-[#806448] transition-colors"
                >
                  <span>Get a Quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center border border-[#4B3828]/40 bg-[#FFFFFF] px-7 py-3.5 sm:py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#4B3828] hover:bg-[#4B3828] hover:text-[#FFFFFF] transition-colors"
                >
                  Contact Us
                </Link>
                {waHref && (
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 border border-[#171717]/20 bg-[#FFFFFF] px-6 py-3.5 sm:py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#171717] hover:border-[#4B3828] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4 text-[#4B3828]" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
