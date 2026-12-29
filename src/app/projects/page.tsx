import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectsDirectory } from "@/components/projects/ProjectsDirectory";
import { getProjects } from "@/lib/data";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = buildPageMetadata({
  title: "Projects | YPR GROUPS",
  description:
    "Explore completed and ongoing building construction, temple construction, stone sculpture, and infrastructure projects by YPR GROUPS.",
  path: "/projects",
});

export default async function ProjectsPage() {
  const projects = await getProjects();
  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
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
              Work Showcase
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#171717] mt-2">
              Projects Portfolio
            </h1>
            <p className="text-base text-[#68645E] max-w-2xl mt-4 leading-relaxed">
              Browse completed and ongoing assignments across residential &amp;
              commercial buildings, temple construction, stone sculpture works,
              and site development.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#FFFFFF] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProjectsDirectory projects={projects} />
        </div>
      </section>
    </>
  );
}
