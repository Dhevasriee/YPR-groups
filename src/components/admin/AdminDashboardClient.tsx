"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, ExternalLink } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { createClient } from "@/lib/supabase/client";
import { ProjectsTab } from "./ProjectsTab";
import { EnquiriesTab } from "./EnquiriesTab";
import {
  CompanyInfoTab,
  GalleryTab,
  ServicesTab,
  TestimonialsTab,
} from "./ContentTabs";
import type {
  CompanyInfoRecord,
  EnquiryRecord,
  GalleryItemRecord,
  ProjectRecord,
  ServiceRecord,
  TestimonialRecord,
} from "@/types/database";

type TabId =
  | "overview"
  | "projects"
  | "gallery"
  | "enquiries"
  | "testimonials"
  | "services"
  | "company";

interface AdminDashboardClientProps {
  adminEmail: string;
  adminName: string;
  company: CompanyInfoRecord;
  services: ServiceRecord[];
  projects: ProjectRecord[];
  gallery: GalleryItemRecord[];
  testimonials: TestimonialRecord[];
  enquiries: EnquiryRecord[];
}

export function AdminDashboardClient({
  adminEmail,
  adminName,
  company,
  services,
  projects,
  gallery,
  testimonials,
  enquiries,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabId>("overview");

  const handleRefresh = async () => {
    router.refresh();
  };

  const handleSignOut = async () => {
    const supabase = createClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    router.push("/admin/login");
    router.refresh();
  };

  const newEnquiriesCount = enquiries.filter((e) => e.status === "new").length;
  const quoteRequestsCount = enquiries.filter(
    (e) => e.enquiry_type === "quotation"
  ).length;

  const tabs: { id: TabId; label: string }[] = [
    { id: "overview", label: "Overview" },
    { id: "enquiries", label: `Enquiries & Quotes (${enquiries.length})` },
    { id: "projects", label: `Projects (${projects.length})` },
    { id: "gallery", label: `Gallery (${gallery.length})` },
    { id: "testimonials", label: `Testimonials (${testimonials.length})` },
    { id: "services", label: "Services" },
    { id: "company", label: "Company Info" },
  ];

  return (
    <div className="min-h-screen bg-[#F5F2EC] text-[#171717]">
      {/* Top Admin Header */}
      <header className="bg-[#FFFFFF] border-b border-[#171717]/12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <BrandLogo size="sm" href="/admin" />
            <span className="hidden sm:inline-block border-l border-[#171717]/15 pl-4 text-xs uppercase tracking-[0.18em] text-[#806448] font-semibold">
              Admin Portal
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden md:inline-block text-xs text-[#68645E]">
              {adminName} ({adminEmail})
            </span>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 border border-[#171717]/20 px-3.5 py-2 text-xs font-medium text-[#171717] hover:bg-[#F5F2EC]"
            >
              <span>Public Site</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 bg-[#4B3828] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#FFFFFF] hover:bg-[#806448] cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Sub-navigation Tabs */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex overflow-x-auto gap-1 border-t border-[#171717]/10">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? "border-[#4B3828] text-[#4B3828]"
                  : "border-transparent text-[#68645E] hover:text-[#171717]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      {/* Tab Content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        {activeTab === "overview" && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-[#FFFFFF] border border-[#171717]/12 p-6">
                <p className="text-xs uppercase tracking-[0.16em] text-[#806448]">
                  New Enquiries
                </p>
                <p className="font-serif text-4xl font-medium text-[#171717] mt-2">
                  {newEnquiriesCount}
                </p>
                <p className="text-xs text-[#68645E] mt-1">
                  {quoteRequestsCount} quotation requests total
                </p>
              </div>
              <div className="bg-[#FFFFFF] border border-[#171717]/12 p-6">
                <p className="text-xs uppercase tracking-[0.16em] text-[#806448]">
                  Projects
                </p>
                <p className="font-serif text-4xl font-medium text-[#171717] mt-2">
                  {projects.length}
                </p>
                <p className="text-xs text-[#68645E] mt-1">
                  {projects.filter((p) => p.status === "completed").length}{" "}
                  completed &bull;{" "}
                  {projects.filter((p) => p.status === "ongoing").length} ongoing
                </p>
              </div>
              <div className="bg-[#FFFFFF] border border-[#171717]/12 p-6">
                <p className="text-xs uppercase tracking-[0.16em] text-[#806448]">
                  Gallery Media
                </p>
                <p className="font-serif text-4xl font-medium text-[#171717] mt-2">
                  {gallery.length}
                </p>
                <p className="text-xs text-[#68645E] mt-1">
                  Images &amp; videos in archive
                </p>
              </div>
              <div className="bg-[#FFFFFF] border border-[#171717]/12 p-6">
                <p className="text-xs uppercase tracking-[0.16em] text-[#806448]">
                  Testimonials
                </p>
                <p className="font-serif text-4xl font-medium text-[#171717] mt-2">
                  {testimonials.length}
                </p>
                <p className="text-xs text-[#68645E] mt-1">
                  Verified client endorsements
                </p>
              </div>
            </div>

            <div className="bg-[#FFFFFF] border border-[#171717]/12 p-8 space-y-4">
              <h2 className="font-serif text-2xl font-medium text-[#171717]">
                Quick Management Actions
              </h2>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setActiveTab("projects")}
                  className="bg-[#4B3828] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFFFFF] hover:bg-[#806448] cursor-pointer"
                >
                  Manage Projects
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("enquiries")}
                  className="border border-[#4B3828] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#4B3828] hover:bg-[#F5F2EC] cursor-pointer"
                >
                  View Enquiries &amp; Quotes
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("gallery")}
                  className="border border-[#4B3828] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#4B3828] hover:bg-[#F5F2EC] cursor-pointer"
                >
                  Upload Gallery Media
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("company")}
                  className="border border-[#4B3828] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#4B3828] hover:bg-[#F5F2EC] cursor-pointer"
                >
                  Edit Company Contact Info
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === "projects" && (
          <ProjectsTab
            initialProjects={projects}
            services={services}
            onRefresh={handleRefresh}
          />
        )}

        {activeTab === "gallery" && (
          <GalleryTab initialItems={gallery} onRefresh={handleRefresh} />
        )}

        {activeTab === "enquiries" && (
          <EnquiriesTab
            initialEnquiries={enquiries}
            onRefresh={handleRefresh}
          />
        )}

        {activeTab === "testimonials" && (
          <TestimonialsTab
            initialTestimonials={testimonials}
            onRefresh={handleRefresh}
          />
        )}

        {activeTab === "services" && (
          <ServicesTab initialServices={services} onRefresh={handleRefresh} />
        )}

        {activeTab === "company" && (
          <CompanyInfoTab
            initialCompany={company}
            onRefresh={handleRefresh}
          />
        )}
      </div>
    </div>
  );
}
