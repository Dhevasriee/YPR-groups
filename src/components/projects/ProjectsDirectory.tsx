"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import type { ProjectRecord } from "@/types/database";

interface ProjectsDirectoryProps {
  projects: ProjectRecord[];
}

const STATUS_FILTERS = [
  { label: "All Status", value: "all" },
  { label: "Completed", value: "completed" },
  { label: "Ongoing", value: "ongoing" },
  { label: "Upcoming", value: "upcoming" },
] as const;

export function ProjectsDirectory({ projects }: ProjectsDirectoryProps) {
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ["all", ...unique];
  }, [projects]);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchStatus =
        statusFilter === "all" || p.status === statusFilter;
      const matchCategory =
        categoryFilter === "all" || p.category === categoryFilter;
      return matchStatus && matchCategory;
    });
  }, [projects, statusFilter, categoryFilter]);

  if (projects.length === 0) {
    return (
      <div className="bg-[#F5F2EC] border border-[#171717]/12 p-10 space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#806448]">
          Portfolio Notice
        </p>
        <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#171717]">
          Projects Are Published Directly From the Admin Dashboard
        </h2>
        <p className="text-sm sm:text-base text-[#68645E] max-w-2xl leading-relaxed">
          Completed projects, ongoing works, temple construction works, building
          developments, and stone sculpture commissions added by YPR GROUPS
          administrators will appear here with full photography and project
          specifications.
        </p>
        <div className="pt-2 flex flex-wrap gap-3">
          <Link
            href="/quote"
            className="bg-[#4B3828] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFFFFF] hover:bg-[#806448] transition-colors"
          >
            Request Project Consultation
          </Link>
          <Link
            href="/admin"
            className="border border-[#4B3828] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#4B3828] hover:bg-[#4B3828] hover:text-[#FFFFFF] transition-colors"
          >
            Open Admin Portal
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {/* Filter Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#171717]/12 pb-6">
        <div className="flex flex-wrap gap-2">
          {STATUS_FILTERS.map((filter) => (
            <button
              key={filter.value}
              type="button"
              onClick={() => setStatusFilter(filter.value)}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] border transition-colors cursor-pointer ${
                statusFilter === filter.value
                  ? "bg-[#4B3828] border-[#4B3828] text-[#FFFFFF]"
                  : "bg-[#FFFFFF] border-[#171717]/15 text-[#171717] hover:border-[#806448]"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <label
            htmlFor="category-filter"
            className="text-xs uppercase tracking-[0.14em] text-[#68645E]"
          >
            Category:
          </label>
          <select
            id="category-filter"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="border border-[#171717]/20 bg-[#FFFFFF] px-3.5 py-2 text-xs text-[#171717] focus:border-[#4B3828] focus:outline-none"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === "all" ? "All Categories" : cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="border border-[#171717]/12 bg-[#F5F2EC] p-8 text-sm text-[#68645E]">
          No projects match the selected filter combination.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="group border border-[#171717]/12 bg-[#FFFFFF] flex flex-col"
            >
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
                  <h2 className="font-serif text-2xl font-medium text-[#171717] group-hover:text-[#4B3828]">
                    <Link href={`/projects/${project.slug}`}>
                      {project.title}
                    </Link>
                  </h2>
                  {project.short_summary && (
                    <p className="text-sm text-[#68645E] line-clamp-2 leading-relaxed">
                      {project.short_summary}
                    </p>
                  )}
                  {project.location && (
                    <p className="inline-flex items-center gap-1.5 text-xs text-[#68645E]">
                      <MapPin className="h-3.5 w-3.5 text-[#806448]" aria-hidden="true" />
                      <span>{project.location}</span>
                    </p>
                  )}
                </div>

                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#4B3828] pt-3 border-t border-[#171717]/10"
                >
                  <span>View Project</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
