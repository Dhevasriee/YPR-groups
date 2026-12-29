# YPR GROUPS — Corporate Website & Admin Platform

Production-ready Next.js App Router, TypeScript, Tailwind CSS, and Supabase corporate website for **YPR GROUPS**.

## Features Implemented

- **Cinematic Scroll Introduction**: Scroll-controlled dual-frame `<canvas>` sequence using the original 14 frames (`ezgif-frame-001.jpg` to `ezgif-frame-014.jpg`), intelligent batched preloading, instant LCP poster, `prefers-reduced-motion` fallback, and smooth **WELCOME TO YPR GROUPS** transition.
- **Eight Dedicated SEO Service Pages**:
  - `/services/construction-building-works`
  - `/services/temple-construction`
  - `/services/stone-sculptures-idols`
  - `/services/architectural-design`
  - `/services/real-estate`
  - `/services/transportation-earth-movers`
  - `/services/finance-services`
  - `/services/catering-services`
- **Corporate Pages**: Home (`/`), About Us (`/about`), Projects (`/projects` & `/projects/[slug]`), Gallery (`/gallery`), Testimonials (`/testimonials`), Contact (`/contact`), Get a Quote (`/quote`), and Privacy Policy (`/privacy-policy`).
- **Supabase Backend & Admin Dashboard (`/admin`)**:
  - Secure Supabase Auth login (`/admin/login`) + `admin_profiles` authorization check.
  - Row Level Security (RLS) on every table.
  - Supabase Storage buckets (`project-media`, `gallery-media`, `service-media`, `company-assets`).
  - Full management for Projects, Gallery images/videos, Testimonials, Services, Company Info, and Customer Enquiries/Quotation Requests.
- **Technical SEO**: Server-rendered HTML, unique titles/descriptions, canonical URLs, Open Graph & Twitter metadata, dynamic `/sitemap.xml`, `/robots.txt`, and JSON-LD (`Organization`, `LocalBusiness` when verified, `WebSite`, `BreadcrumbList`, `Service`, `VideoObject`).

## Setup Instructions

### 1. Environment Variables
Copy `.env.example` to `.env.local` and configure:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
NEXT_PUBLIC_SITE_URL=https://www.yprgroups.com
NEXT_PUBLIC_GSC_VERIFICATION=
NEXT_PUBLIC_GA_ID=
NEXT_PUBLIC_WHATSAPP_NUMBER=
```

### 2. Supabase Database & Storage Setup
1. Open your Supabase project **SQL Editor**.
2. Execute `supabase/schema.sql` to create all tables, triggers, RLS policies, and Storage buckets.
3. Execute `supabase/seed.sql` to populate initial company settings and the 8 service records.
4. Create an admin user in **Authentication -> Users**, copy their UUID, and insert a record into `public.admin_profiles`:
   ```sql
   insert into public.admin_profiles (id, email, full_name, role, is_active)
   values ('<AUTH_USER_UUID>', '<ADMIN_EMAIL>', 'YPR Admin', 'super_admin', true);
   ```

### 3. Local Development
```bash
npm install
npm run dev
```

### 4. Production Build & Vercel Deployment
```bash
npm run typecheck
npm run lint
npm run build
```
Push to GitHub and import the repository in Vercel with the environment variables from `.env.example` configured in Project Settings.
