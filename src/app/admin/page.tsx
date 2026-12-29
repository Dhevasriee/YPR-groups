import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ShieldAlert, ArrowLeft } from "lucide-react";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";
import { getCompanyInfo, getServices } from "@/lib/data";
import { getAdminSession } from "@/lib/supabase/admin-auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type {
  EnquiryRecord,
  GalleryItemRecord,
  ProjectRecord,
  TestimonialRecord,
} from "@/types/database";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Dashboard | YPR GROUPS",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const session = await getAdminSession();

  if (!session.configured) {
    redirect("/admin/login");
  }

  if (!session.userId) {
    redirect("/admin/login");
  }

  if (!session.isAuthorizedAdmin) {
    return (
      <div className="min-h-screen bg-[#F5F2EC] flex items-center justify-center px-4">
        <div className="max-w-lg w-full bg-[#FFFFFF] border border-[#171717]/15 p-8 space-y-5">
          <div className="flex items-start gap-3">
            <ShieldAlert className="h-6 w-6 text-[#4B3828] shrink-0 mt-0.5" />
            <div>
              <h1 className="font-serif text-2xl font-medium text-[#171717]">
                Admin Authorization Required
              </h1>
              <p className="text-sm text-[#68645E] mt-2 leading-relaxed">
                Signed in as <strong>{session.email}</strong>, but this user
                account is not yet listed as an active administrator in{" "}
                <code>public.admin_profiles</code>.
              </p>
              <p className="text-xs text-[#68645E] mt-3 bg-[#F5F2EC] p-3 font-mono">
                User UUID: {session.userId}
              </p>
            </div>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#4B3828]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Return to Website</span>
          </Link>
        </div>
      </div>
    );
  }

  const supabase = await createServerSupabaseClient();
  const [company, services, projectsRes, galleryRes, testimonialsRes, enquiriesRes] =
    await Promise.all([
      getCompanyInfo(),
      getServices(),
      supabase
        ? supabase
            .from("projects")
            .select("*")
            .order("display_order", { ascending: true })
            .order("created_at", { ascending: false })
        : Promise.resolve({ data: [] }),
      supabase
        ? supabase
            .from("gallery_items")
            .select("*")
            .order("created_at", { ascending: false })
        : Promise.resolve({ data: [] }),
      supabase
        ? supabase
            .from("testimonials")
            .select("*")
            .order("created_at", { ascending: false })
        : Promise.resolve({ data: [] }),
      supabase
        ? supabase
            .from("enquiries")
            .select("*")
            .order("created_at", { ascending: false })
        : Promise.resolve({ data: [] }),
    ]);

  return (
    <AdminDashboardClient
      adminEmail={session.email || ""}
      adminName={session.fullName}
      company={company}
      services={services}
      projects={(projectsRes.data as ProjectRecord[]) || []}
      gallery={(galleryRes.data as GalleryItemRecord[]) || []}
      testimonials={(testimonialsRes.data as TestimonialRecord[]) || []}
      enquiries={(enquiriesRes.data as EnquiryRecord[]) || []}
    />
  );
}
