export type ProjectStatus = "completed" | "ongoing" | "upcoming";
export type MediaType = "image" | "video";
export type EnquiryType = "general" | "service" | "quotation";
export type EnquiryStatus = "new" | "in_review" | "quoted" | "closed";

export interface CompanyInfoRecord {
  id: string;
  company_name: string;
  tagline: string;
  short_description: string;
  about_profile: string;
  vision: string;
  mission: string;
  founder_name: string;
  founder_role: string;
  founder_bio: string;
  experience_summary: string;
  address: string;
  city_region: string;
  phone_primary: string;
  phone_secondary: string;
  email: string;
  whatsapp_number: string;
  office_hours: string;
  google_maps_embed_url: string;
  instagram_url: string;
  facebook_url: string;
  linkedin_url: string;
  youtube_url: string;
  logo_url: string;
  created_at?: string;
  updated_at?: string;
}

export interface ServiceRecord {
  id: string;
  slug: string;
  title: string;
  short_title: string;
  tagline: string;
  short_description: string;
  overview: string;
  detailed_description: string[];
  offerings: string[];
  benefits: { title: string; detail: string }[];
  hero_image_url: string;
  hero_image_alt: string;
  seo_title: string;
  seo_description: string;
  display_order: number;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface ProjectRecord {
  id: string;
  slug: string;
  title: string;
  service_id: string | null;
  category: string;
  status: ProjectStatus;
  location: string;
  client_name: string;
  completion_year: string;
  short_summary: string;
  description: string;
  scope_of_work: string[];
  cover_image_url: string;
  cover_image_alt: string;
  is_featured: boolean;
  is_published: boolean;
  display_order: number;
  created_at?: string;
  updated_at?: string;
}

export interface ProjectMediaRecord {
  id: string;
  project_id: string;
  media_type: MediaType;
  media_url: string;
  thumbnail_url: string;
  alt_text: string;
  caption: string;
  display_order: number;
  created_at?: string;
  updated_at?: string;
}

export interface GalleryItemRecord {
  id: string;
  title: string;
  category:
    | "Construction"
    | "Temples"
    | "Stone Sculptures"
    | "Architecture"
    | "Real Estate"
    | "Earth Movers"
    | "Events & Videos";
  media_type: MediaType;
  media_url: string;
  thumbnail_url: string;
  alt_text: string;
  description: string;
  project_id: string | null;
  service_id: string | null;
  is_published: boolean;
  display_order: number;
  created_at?: string;
  updated_at?: string;
}

export interface TestimonialRecord {
  id: string;
  client_name: string;
  client_role: string;
  location: string;
  quote: string;
  rating: number;
  project_id: string | null;
  service_id: string | null;
  project_title?: string;
  is_featured: boolean;
  is_published: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface EnquiryRecord {
  id: string;
  enquiry_type: EnquiryType;
  customer_name: string;
  phone: string;
  email: string;
  service_id: string | null;
  interested_service: string;
  location: string;
  project_description: string;
  additional_requirements: string;
  estimated_budget: string;
  preferred_timeline: string;
  source_page: string;
  status: EnquiryStatus;
  admin_notes: string;
  created_at: string;
  updated_at: string;
}
