-- YPR GROUPS — Production PostgreSQL / Supabase Schema
-- Run this script in Supabase SQL Editor.

create extension if not exists "pgcrypto";

-- =============================================================================
-- 1. AUTOMATIC updated_at TRIGGER FUNCTION
-- =============================================================================
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc'::text, now());
  return new;
end;
$$;

-- =============================================================================
-- 2. ADMIN PROFILES (Authorizes specific authenticated users for admin access)
-- =============================================================================
create table if not exists public.admin_profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null unique,
  full_name text not null default 'Administrator',
  role text not null default 'admin' check (role in ('admin', 'super_admin')),
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now())
);

create trigger set_admin_profiles_updated_at
  before update on public.admin_profiles
  for each row execute function public.handle_updated_at();

create or replace function public.is_admin_user()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_profiles ap
    where ap.id = auth.uid()
      and ap.is_active = true
  );
$$;

-- =============================================================================
-- 3. COMPANY INFORMATION (Singleton configuration editable via Admin)
-- =============================================================================
create table if not exists public.company_info (
  id uuid primary key default gen_random_uuid(),
  company_name text not null default 'YPR GROUPS',
  tagline text not null default '',
  short_description text not null default '',
  about_profile text not null default '',
  vision text not null default '',
  mission text not null default '',
  founder_name text not null default '',
  founder_role text not null default 'Founder & Managing Director',
  founder_bio text not null default '',
  experience_summary text not null default '',
  address text not null default '',
  city_region text not null default '',
  phone_primary text not null default '',
  phone_secondary text not null default '',
  email text not null default '',
  whatsapp_number text not null default '',
  office_hours text not null default 'Monday – Saturday: 9:30 AM – 6:30 PM',
  google_maps_embed_url text not null default '',
  instagram_url text not null default '',
  facebook_url text not null default '',
  linkedin_url text not null default '',
  youtube_url text not null default '',
  logo_url text not null default '',
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now())
);

create trigger set_company_info_updated_at
  before update on public.company_info
  for each row execute function public.handle_updated_at();

-- =============================================================================
-- 4. SERVICES
-- =============================================================================
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  short_title text not null,
  tagline text not null default '',
  short_description text not null default '',
  overview text not null default '',
  detailed_description jsonb not null default '[]'::jsonb,
  offerings jsonb not null default '[]'::jsonb,
  benefits jsonb not null default '[]'::jsonb,
  hero_image_url text not null default '',
  hero_image_alt text not null default '',
  seo_title text not null default '',
  seo_description text not null default '',
  display_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now())
);

create index if not exists idx_services_slug on public.services (slug);
create index if not exists idx_services_order on public.services (display_order);

create trigger set_services_updated_at
  before update on public.services
  for each row execute function public.handle_updated_at();

-- =============================================================================
-- 5. PROJECTS
-- =============================================================================
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  service_id uuid references public.services (id) on delete set null,
  category text not null,
  status text not null default 'ongoing' check (status in ('completed', 'ongoing', 'upcoming')),
  location text not null default '',
  client_name text not null default '',
  completion_year text not null default '',
  short_summary text not null default '',
  description text not null default '',
  scope_of_work jsonb not null default '[]'::jsonb,
  cover_image_url text not null default '',
  cover_image_alt text not null default '',
  is_featured boolean not null default false,
  is_published boolean not null default true,
  display_order integer not null default 0,
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now())
);

create index if not exists idx_projects_slug on public.projects (slug);
create index if not exists idx_projects_service_id on public.projects (service_id);
create index if not exists idx_projects_status on public.projects (status);
create index if not exists idx_projects_featured on public.projects (is_featured, is_published);

create trigger set_projects_updated_at
  before update on public.projects
  for each row execute function public.handle_updated_at();

-- =============================================================================
-- 6. PROJECT MEDIA (Images & Videos linked to Projects)
-- =============================================================================
create table if not exists public.project_media (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id) on delete cascade,
  media_type text not null default 'image' check (media_type in ('image', 'video')),
  media_url text not null,
  thumbnail_url text not null default '',
  alt_text text not null default '',
  caption text not null default '',
  display_order integer not null default 0,
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now())
);

create index if not exists idx_project_media_project_id on public.project_media (project_id);

create trigger set_project_media_updated_at
  before update on public.project_media
  for each row execute function public.handle_updated_at();

-- =============================================================================
-- 7. GALLERY ITEMS (Images & Videos across categories)
-- =============================================================================
create table if not exists public.gallery_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null check (category in ('Construction', 'Temples', 'Stone Sculptures', 'Architecture', 'Real Estate', 'Earth Movers', 'Events & Videos')),
  media_type text not null default 'image' check (media_type in ('image', 'video')),
  media_url text not null,
  thumbnail_url text not null default '',
  alt_text text not null default '',
  description text not null default '',
  project_id uuid references public.projects (id) on delete set null,
  service_id uuid references public.services (id) on delete set null,
  is_published boolean not null default true,
  display_order integer not null default 0,
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now())
);

create index if not exists idx_gallery_category on public.gallery_items (category, is_published);

create trigger set_gallery_items_updated_at
  before update on public.gallery_items
  for each row execute function public.handle_updated_at();

-- =============================================================================
-- 8. TESTIMONIALS
-- =============================================================================
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  client_name text not null,
  client_role text not null default '',
  location text not null default '',
  quote text not null,
  rating integer not null default 5 check (rating between 1 and 5),
  project_id uuid references public.projects (id) on delete set null,
  service_id uuid references public.services (id) on delete set null,
  is_featured boolean not null default false,
  is_published boolean not null default true,
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now())
);

create index if not exists idx_testimonials_published on public.testimonials (is_published, is_featured);

create trigger set_testimonials_updated_at
  before update on public.testimonials
  for each row execute function public.handle_updated_at();

-- =============================================================================
-- 9. ENQUIRIES & QUOTATION REQUESTS
-- =============================================================================
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  enquiry_type text not null default 'general' check (enquiry_type in ('general', 'service', 'quotation')),
  customer_name text not null,
  phone text not null,
  email text not null default '',
  service_id uuid references public.services (id) on delete set null,
  interested_service text not null default '',
  location text not null default '',
  project_description text not null,
  additional_requirements text not null default '',
  estimated_budget text not null default '',
  preferred_timeline text not null default '',
  source_page text not null default '/',
  status text not null default 'new' check (status in ('new', 'in_review', 'quoted', 'closed')),
  admin_notes text not null default '',
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now())
);

create index if not exists idx_enquiries_type_status on public.enquiries (enquiry_type, status, created_at desc);

create trigger set_enquiries_updated_at
  before update on public.enquiries
  for each row execute function public.handle_updated_at();

-- =============================================================================
-- 10. ROW LEVEL SECURITY (RLS) POLICIES
-- =============================================================================
alter table public.admin_profiles enable row level security;
alter table public.company_info enable row level security;
alter table public.services enable row level security;
alter table public.projects enable row level security;
alter table public.project_media enable row level security;
alter table public.gallery_items enable row level security;
alter table public.testimonials enable row level security;
alter table public.enquiries enable row level security;

-- admin_profiles: admins can read their own profile; super_admins manage profiles
create policy "Admins can view own profile"
  on public.admin_profiles for select
  to authenticated
  using (auth.uid() = id);

-- company_info: public read, admin write
create policy "Public can read company info"
  on public.company_info for select
  to anon, authenticated
  using (true);

create policy "Admins can manage company info"
  on public.company_info for all
  to authenticated
  using (public.is_admin_user())
  with check (public.is_admin_user());

-- services: public read active services, admin full access
create policy "Public can read active services"
  on public.services for select
  to anon, authenticated
  using (is_active = true or public.is_admin_user());

create policy "Admins can manage services"
  on public.services for all
  to authenticated
  using (public.is_admin_user())
  with check (public.is_admin_user());

-- projects: public read published projects, admin full access
create policy "Public can read published projects"
  on public.projects for select
  to anon, authenticated
  using (is_published = true or public.is_admin_user());

create policy "Admins can manage projects"
  on public.projects for all
  to authenticated
  using (public.is_admin_user())
  with check (public.is_admin_user());

-- project_media: public read for published projects, admin full access
create policy "Public can read media of published projects"
  on public.project_media for select
  to anon, authenticated
  using (
    exists (
      select 1 from public.projects p
      where p.id = project_media.project_id
        and (p.is_published = true or public.is_admin_user())
    )
  );

create policy "Admins can manage project media"
  on public.project_media for all
  to authenticated
  using (public.is_admin_user())
  with check (public.is_admin_user());

-- gallery_items: public read published, admin full access
create policy "Public can read published gallery items"
  on public.gallery_items for select
  to anon, authenticated
  using (is_published = true or public.is_admin_user());

create policy "Admins can manage gallery items"
  on public.gallery_items for all
  to authenticated
  using (public.is_admin_user())
  with check (public.is_admin_user());

-- testimonials: public read published, admin full access
create policy "Public can read published testimonials"
  on public.testimonials for select
  to anon, authenticated
  using (is_published = true or public.is_admin_user());

create policy "Admins can manage testimonials"
  on public.testimonials for all
  to authenticated
  using (public.is_admin_user())
  with check (public.is_admin_user());

-- enquiries: public can INSERT validated requests; ONLY admins can SELECT/UPDATE/DELETE
create policy "Public can submit enquiries"
  on public.enquiries for insert
  to anon, authenticated
  with check (
    char_length(trim(customer_name)) >= 2
    and char_length(trim(phone)) >= 6
    and char_length(trim(project_description)) >= 5
  );

create policy "Admins can view and manage enquiries"
  on public.enquiries for select
  to authenticated
  using (public.is_admin_user());

create policy "Admins can update enquiries"
  on public.enquiries for update
  to authenticated
  using (public.is_admin_user())
  with check (public.is_admin_user());

create policy "Admins can delete enquiries"
  on public.enquiries for delete
  to authenticated
  using (public.is_admin_user());

-- =============================================================================
-- 11. SUPABASE STORAGE BUCKETS & POLICIES
-- =============================================================================
insert into storage.buckets (id, name, public)
values
  ('project-media', 'project-media', true),
  ('gallery-media', 'gallery-media', true),
  ('service-media', 'service-media', true),
  ('company-assets', 'company-assets', true)
on conflict (id) do nothing;

create policy "Public read access for YPR public media buckets"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id in ('project-media', 'gallery-media', 'service-media', 'company-assets'));

create policy "Admins can upload media to YPR buckets"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id in ('project-media', 'gallery-media', 'service-media', 'company-assets')
    and public.is_admin_user()
  );

create policy "Admins can update media in YPR buckets"
  on storage.objects for update
  to authenticated
  using (
    bucket_id in ('project-media', 'gallery-media', 'service-media', 'company-assets')
    and public.is_admin_user()
  );

create policy "Admins can delete media in YPR buckets"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id in ('project-media', 'gallery-media', 'service-media', 'company-assets')
    and public.is_admin_user()
  );
