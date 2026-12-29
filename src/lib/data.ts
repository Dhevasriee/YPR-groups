import { cache } from "react";
import { createPublicSupabaseClient } from "@/lib/supabase/server";
import { SERVICES, SITE_CONFIG, type ServiceDefinition } from "@/lib/site-config";
import type {
  CompanyInfoRecord,
  GalleryItemRecord,
  ProjectMediaRecord,
  ProjectRecord,
  ServiceRecord,
  TestimonialRecord,
} from "@/types/database";

const FALLBACK_COMPANY_INFO: CompanyInfoRecord = {
  id: "default-company-info",
  company_name: SITE_CONFIG.name,
  tagline: SITE_CONFIG.tagline,
  short_description: SITE_CONFIG.description,
  about_profile:
    "YPR GROUPS operates as an integrated multi-service organization uniting civil engineering, traditional temple craftsmanship, stone artistry, architectural design, real estate, earthmoving logistics, project finance facilitation, and event catering under disciplined management.",
  vision: SITE_CONFIG.about.vision,
  mission: SITE_CONFIG.about.mission,
  founder_name: SITE_CONFIG.about.founderName,
  founder_role: SITE_CONFIG.about.founderRole,
  founder_bio: SITE_CONFIG.about.founderBio,
  experience_summary:
    "[Verified company milestones, years of practice, and key achievements will be populated by YPR GROUPS via the Admin Dashboard.]",
  address: SITE_CONFIG.contact.address,
  city_region: SITE_CONFIG.contact.cityRegion,
  phone_primary: SITE_CONFIG.contact.phonePrimary,
  phone_secondary: SITE_CONFIG.contact.phoneSecondary,
  email: SITE_CONFIG.contact.email,
  whatsapp_number: SITE_CONFIG.whatsappNumber,
  office_hours: SITE_CONFIG.contact.officeHours,
  google_maps_embed_url: SITE_CONFIG.contact.mapEmbedUrl,
  instagram_url: SITE_CONFIG.socials.instagram,
  facebook_url: SITE_CONFIG.socials.facebook,
  linkedin_url: SITE_CONFIG.socials.linkedin,
  youtube_url: SITE_CONFIG.socials.youtube,
  logo_url: "",
};

function mapStaticServiceToRecord(s: ServiceDefinition, index: number): ServiceRecord {
  return {
    id: `static-${s.slug}`,
    slug: s.slug,
    title: s.title,
    short_title: s.shortTitle,
    tagline: s.tagline,
    short_description: s.shortDescription,
    overview: s.overview,
    detailed_description: s.detailedDescription,
    offerings: s.offerings,
    benefits: s.benefits,
    hero_image_url: s.heroImage,
    hero_image_alt: s.heroImageAlt,
    seo_title: s.seoTitle,
    seo_description: s.seoDescription,
    display_order: index + 1,
    is_active: true,
  };
}

export const getCompanyInfo = cache(async (): Promise<CompanyInfoRecord> => {
  const supabase = createPublicSupabaseClient();
  if (!supabase) return FALLBACK_COMPANY_INFO;

  try {
    const { data, error } = await supabase
      .from("company_info")
      .select("*")
      .limit(1)
      .maybeSingle();

    if (error || !data) return FALLBACK_COMPANY_INFO;
    return {
      ...FALLBACK_COMPANY_INFO,
      ...data,
    };
  } catch {
    return FALLBACK_COMPANY_INFO;
  }
});

export const getServices = cache(async (): Promise<ServiceRecord[]> => {
  const staticList = SERVICES.map(mapStaticServiceToRecord);
  const supabase = createPublicSupabaseClient();
  if (!supabase) return staticList;

  try {
    const { data, error } = await supabase
      .from("services")
      .select("*")
      .eq("is_active", true)
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) return staticList;

    // Merge DB fields with baseline rich definitions so no field is blank
    return staticList.map((fallback) => {
      const match = data.find((d) => d.slug === fallback.slug);
      if (!match) return fallback;
      return {
        ...fallback,
        ...match,
        detailed_description:
          Array.isArray(match.detailed_description) && match.detailed_description.length > 0
            ? match.detailed_description
            : fallback.detailed_description,
        offerings:
          Array.isArray(match.offerings) && match.offerings.length > 0
            ? match.offerings
            : fallback.offerings,
        benefits:
          Array.isArray(match.benefits) && match.benefits.length > 0
            ? match.benefits
            : fallback.benefits,
        hero_image_url: match.hero_image_url || fallback.hero_image_url,
        hero_image_alt: match.hero_image_alt || fallback.hero_image_alt,
        overview: match.overview || fallback.overview,
        seo_title: match.seo_title || fallback.seo_title,
        seo_description: match.seo_description || fallback.seo_description,
      };
    });
  } catch {
    return staticList;
  }
});

export const getServiceRecordBySlug = cache(
  async (slug: string): Promise<ServiceRecord | null> => {
    const all = await getServices();
    return all.find((s) => s.slug === slug) || null;
  }
);

export const getProjects = cache(
  async (options?: { featuredOnly?: boolean; limit?: number }): Promise<ProjectRecord[]> => {
    const supabase = createPublicSupabaseClient();
    if (!supabase) return [];

    try {
      let query = supabase
        .from("projects")
        .select("*")
        .eq("is_published", true)
        .order("display_order", { ascending: true })
        .order("created_at", { ascending: false });

      if (options?.featuredOnly) {
        query = query.eq("is_featured", true);
      }
      if (options?.limit) {
        query = query.limit(options.limit);
      }

      const { data, error } = await query;
      if (error || !data) return [];
      return data as ProjectRecord[];
    } catch {
      return [];
    }
  }
);

export const getProjectBySlug = cache(
  async (slug: string): Promise<{ project: ProjectRecord; media: ProjectMediaRecord[] } | null> => {
    const supabase = createPublicSupabaseClient();
    if (!supabase) return null;

    try {
      const { data: project, error } = await supabase
        .from("projects")
        .select("*")
        .eq("slug", slug)
        .eq("is_published", true)
        .maybeSingle();

      if (error || !project) return null;

      const { data: media } = await supabase
        .from("project_media")
        .select("*")
        .eq("project_id", project.id)
        .order("display_order", { ascending: true });

      return {
        project: project as ProjectRecord,
        media: (media as ProjectMediaRecord[]) || [],
      };
    } catch {
      return null;
    }
  }
);

export const getProjectsForService = cache(
  async (serviceSlug: string, serviceTitle: string): Promise<ProjectRecord[]> => {
    const all = await getProjects();
    return all
      .filter(
        (p) =>
          p.category.toLowerCase().includes(serviceTitle.toLowerCase()) ||
          p.category.toLowerCase().includes(serviceSlug.replace(/-/g, " "))
      )
      .slice(0, 3);
  }
);

export const getGalleryItems = cache(async (): Promise<GalleryItemRecord[]> => {
  const supabase = createPublicSupabaseClient();
  if (!supabase) return [];

  try {
    const { data, error } = await supabase
      .from("gallery_items")
      .select("*")
      .eq("is_published", true)
      .order("display_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error || !data) return [];
    return data as GalleryItemRecord[];
  } catch {
    return [];
  }
});

export const getTestimonials = cache(
  async (featuredOnly = false): Promise<TestimonialRecord[]> => {
    const supabase = createPublicSupabaseClient();
    if (!supabase) return [];

    try {
      let query = supabase
        .from("testimonials")
        .select("*")
        .eq("is_published", true)
        .order("created_at", { ascending: false });

      if (featuredOnly) {
        query = query.eq("is_featured", true);
      }

      const { data, error } = await query;
      if (error || !data) return [];
      return data as TestimonialRecord[];
    } catch {
      return [];
    }
  }
);
