import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, MapPin, Building2 } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { getProjectBySlug } from "@/lib/data";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const result = await getProjectBySlug(slug);
  if (!result) {
    return { title: "Project Not Found | YPR GROUPS" };
  }
  return buildPageMetadata({
    title: `${result.project.title} | Projects | YPR GROUPS`,
    description:
      result.project.short_summary ||
      `${result.project.title} — ${result.project.category} project by YPR GROUPS.`,
    path: `/projects/${result.project.slug}`,
    image:
      result.project.cover_image_url ||
      "/images/services/construction-building.jpg",
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const result = await getProjectBySlug(slug);

  if (!result) {
    notFound();
  }

  const { project, media } = result;
  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
    { name: project.title, path: `/projects/${project.slug}` },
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 space-y-6">
              <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.18em]">
                <span className="text-[#806448] font-semibold">
                  {project.category}
                </span>
                <span className="border border-[#4B3828]/40 px-3 py-1 text-[#4B3828]">
                  {project.status}
                </span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#171717] leading-[1.1]">
                {project.title}
              </h1>

              {project.short_summary && (
                <p className="text-base text-[#68645E] leading-relaxed">
                  {project.short_summary}
                </p>
              )}

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#171717]/10 text-sm">
                {project.location && (
                  <div className="flex items-start gap-2.5">
                    <MapPin className="h-4 w-4 text-[#806448] mt-0.5 shrink-0" />
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.14em] text-[#68645E]">
                        Location
                      </dt>
                      <dd className="font-medium text-[#171717]">
                        {project.location}
                      </dd>
                    </div>
                  </div>
                )}
                {project.completion_year && (
                  <div className="flex items-start gap-2.5">
                    <Calendar className="h-4 w-4 text-[#806448] mt-0.5 shrink-0" />
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.14em] text-[#68645E]">
                        Year / Stage
                      </dt>
                      <dd className="font-medium text-[#171717]">
                        {project.completion_year}
                      </dd>
                    </div>
                  </div>
                )}
                {project.client_name && (
                  <div className="flex items-start gap-2.5">
                    <Building2 className="h-4 w-4 text-[#806448] mt-0.5 shrink-0" />
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.14em] text-[#68645E]">
                        Client
                      </dt>
                      <dd className="font-medium text-[#171717]">
                        {project.client_name}
                      </dd>
                    </div>
                  </div>
                )}
              </dl>

              <div className="pt-4 flex flex-wrap gap-4">
                <Link
                  href="/quote"
                  className="bg-[#4B3828] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FFFFFF] hover:bg-[#806448] transition-colors"
                >
                  Request Similar Project Quote
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 border border-[#171717]/20 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#171717] hover:bg-[#F5F2EC] transition-colors"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>All Projects</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#171717]/12 bg-[#F5F2EC]">
                <Image
                  src={
                    project.cover_image_url ||
                    "/images/services/construction-building.jpg"
                  }
                  alt={project.cover_image_alt || project.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECT DETAILS & MEDIA */}
      <section className="bg-[#F5F2EC] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {project.description && (
            <div className="bg-[#FFFFFF] border border-[#171717]/12 p-8 sm:p-10 max-w-4xl">
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#171717] mb-4">
                Project Overview
              </h2>
              <p className="text-base text-[#68645E] leading-relaxed whitespace-pre-line">
                {project.description}
              </p>
            </div>
          )}

          {media.length > 0 && (
            <div className="space-y-6">
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#171717]">
                Project Media Gallery
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {media.map((item) => (
                  <figure
                    key={item.id}
                    className="bg-[#FFFFFF] border border-[#171717]/12 overflow-hidden"
                  >
                    {item.media_type === "video" ? (
                      <video
                        controls
                        preload="metadata"
                        poster={item.thumbnail_url || undefined}
                        className="w-full aspect-video bg-[#171717]"
                      >
                        <source src={item.media_url} />
                      </video>
                    ) : (
                      <div className="relative aspect-[16/10] w-full">
                        <Image
                          src={item.media_url}
                          alt={item.alt_text || project.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover"
                        />
                      </div>
                    )}
                    {item.caption && (
                      <figcaption className="p-4 text-xs text-[#68645E]">
                        {item.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
