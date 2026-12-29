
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

- **Corporate Pages**:
  - Home (`/`)
  - About Us (`/about`)
  - Projects (`/projects` & `/projects/[slug]`)
  - Gallery (`/gallery`)
  - Testimonials (`/testimonials`)
  - Contact (`/contact`)
  - Get a Quote (`/quote`)
  - Privacy Policy (`/privacy-policy`)

- **Supabase Backend & Admin Dashboard (`/admin`)**:
  - Secure Supabase Auth login (`/admin/login`) + `admin_profiles` authorization check.
  - Row Level Security (RLS) on every table.
  - Supabase Storage buckets (`project-media`, `gallery-media`, `service-media`, `company-assets`).
  - Full management for Projects, Gallery images/videos, Testimonials, Services, Company Info, and Customer Enquiries/Quotation Requests.

- **Technical SEO**:
  - Server-rendered HTML.
  - Unique titles and descriptions.
  - Canonical URLs.
  - Open Graph and Twitter metadata.
  - Dynamic `/sitemap.xml` and `/robots.txt`.
  - JSON-LD (`Organization`, `LocalBusiness` when verified, `WebSite`, `BreadcrumbList`, `Service`, `VideoObject`).

## Technology Stack

- **Frontend:** Next.js (React.js), TypeScript, Tailwind CSS
- **Backend:** Supabase
- **Database:** PostgreSQL
- **Authentication:** Supabase Auth
- **Storage:** Supabase Storage
- **Version Control:** Git and GitHub

## Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/Dhevasriee/YPR-groups.git
cd YPR-groups
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Variables

Copy `.env.example` to `.env.local` and configure:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
NEXT_PUBLIC_SITE_URL=https://www.yprgroups.com
NEXT_PUBLIC_GSC_VERIFICATION=
NEXT_PUBLIC_GA_ID=
NEXT_PUBLIC_WHATSAPP_NUMBER=
```

Replace the placeholder values with your actual project configuration.

### 4. Supabase Database & Storage Setup

1. Open your Supabase project **SQL Editor**.
2. Execute `supabase/schema.sql` to create all tables, triggers, RLS policies, and Storage buckets.
3. Execute `supabase/seed.sql` to populate initial company settings and the eight service records.
4. Create an admin user in **Authentication → Users**.
5. Copy the user's UUID and insert a record into `public.admin_profiles`:

```sql
insert into public.admin_profiles (id, email, full_name, role, is_active)
values ('<AUTH_USER_UUID>', '<ADMIN_EMAIL>', 'YPR Admin', 'super_admin', true);
```

### 5. Local Development

Run the following command:

```bash
npm run dev
```

Open your browser and visit:

```text
http://localhost:3000
```

### 6. Production Build

Run the following commands:

```bash
npm run typecheck
npm run lint
npm run build
```

### 7. GitHub Upload

Add and commit your project changes:

```bash
git add .
git commit -m "Update YPR Groups website"
git push origin main
```

### 8. Vercel Deployment

1. Open [Vercel](https://vercel.com/).
2. Sign in using your GitHub account.
3. Import the `YPR-groups` repository.
4. Configure the required environment variables in Vercel Project Settings.
5. Deploy the project.

## Project Purpose

The YPR GROUPS website provides a centralized digital platform to showcase company information, services, projects, gallery, testimonials, and customer enquiries.

The admin dashboard helps authorized administrators manage website content and customer requests.

## Developer Information

**Project Name:** YPR GROUPS Corporate Website

**Project Type:** Full Stack Web Development

**Frontend:** Next.js, React.js, Tailwind CSS

**Backend:** Supabase

**Database:** PostgreSQL

**Version Control:** GitHub

---

**Developed for YPR GROUPS**
