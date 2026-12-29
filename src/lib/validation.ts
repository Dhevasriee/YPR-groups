import { z } from "zod";

export const enquirySchema = z.object({
  enquiry_type: z.enum(["general", "service", "quotation"]).default("general"),
  customer_name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Name is too long."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid contact phone number.")
    .max(25, "Phone number is too long.")
    .regex(/^[+\d\s()-]{7,25}$/, "Please enter a valid phone number."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .or(z.literal(""))
    .default(""),
  interested_service: z.string().trim().max(160).default(""),
  location: z.string().trim().max(180).default(""),
  project_description: z
    .string()
    .trim()
    .min(10, "Please describe your project or requirement (at least 10 characters).")
    .max(3000, "Description must be under 3000 characters."),
  additional_requirements: z.string().trim().max(2000).default(""),
  estimated_budget: z.string().trim().max(120).default(""),
  preferred_timeline: z.string().trim().max(120).default(""),
  source_page: z.string().trim().max(200).default("/"),
  // Honeypot anti-spam field (must remain empty)
  company_website: z.string().max(0, "Spam check failed.").optional().default(""),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export const projectSchema = z.object({
  title: z.string().trim().min(2).max(160),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(160)
    .regex(/^[a-z0-9-]+$/, "Slug must contain lowercase letters, numbers, and hyphens only."),
  category: z.string().trim().min(2).max(100),
  status: z.enum(["completed", "ongoing", "upcoming"]),
  location: z.string().trim().max(160).default(""),
  client_name: z.string().trim().max(160).default(""),
  completion_year: z.string().trim().max(30).default(""),
  short_summary: z.string().trim().max(500).default(""),
  description: z.string().trim().max(5000).default(""),
  cover_image_url: z.string().trim().max(1000).default(""),
  cover_image_alt: z.string().trim().max(300).default(""),
  service_id: z.string().uuid().nullable().optional().default(null),
  is_featured: z.boolean().default(false),
  is_published: z.boolean().default(true),
});

export const galleryItemSchema = z.object({
  title: z.string().trim().min(2).max(160),
  category: z.enum([
    "Construction",
    "Temples",
    "Stone Sculptures",
    "Architecture",
    "Real Estate",
    "Earth Movers",
    "Events & Videos",
  ]),
  media_type: z.enum(["image", "video"]),
  media_url: z.string().trim().min(1).max(1000),
  thumbnail_url: z.string().trim().max(1000).default(""),
  alt_text: z.string().trim().max(300).default(""),
  description: z.string().trim().max(1000).default(""),
  is_published: z.boolean().default(true),
});

export const testimonialSchema = z.object({
  client_name: z.string().trim().min(2).max(140),
  client_role: z.string().trim().max(140).default(""),
  location: z.string().trim().max(140).default(""),
  quote: z.string().trim().min(10).max(1500),
  rating: z.number().int().min(1).max(5).default(5),
  project_id: z.string().uuid().nullable().optional().default(null),
  service_id: z.string().uuid().nullable().optional().default(null),
  is_featured: z.boolean().default(false),
  is_published: z.boolean().default(true),
});
