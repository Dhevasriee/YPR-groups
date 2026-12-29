-- YPR GROUPS — Initial Seed Data
-- Run after schema.sql in Supabase SQL Editor.

insert into public.company_info (
  company_name,
  tagline,
  short_description,
  about_profile,
  vision,
  mission,
  founder_name,
  founder_role,
  founder_bio,
  experience_summary,
  address,
  city_region,
  phone_primary,
  phone_secondary,
  email,
  office_hours
)
select
  'YPR GROUPS',
  'Multi-Service Construction, Heritage Craftsmanship & Infrastructure Organization',
  'YPR GROUPS delivers civil construction, traditional temple architecture, stone sculpting, architectural design, real estate, earthmoving logistics, finance facilitation, and event catering.',
  '[Update full corporate profile in Admin Dashboard.]',
  'To build enduring residential, commercial, and sacred spaces while delivering dependable multi-sector services anchored in structural integrity, craftsmanship, and transparent execution.',
  'To unite civil engineering, traditional temple artistry, architectural planning, logistics, and allied corporate services under one accountable organization committed to timely delivery and enduring quality.',
  '[Founder Name — Update in Admin]',
  'Founder & Managing Director',
  '[Founder introduction and verified background — Update in Admin Dashboard.]',
  '[Verified company milestones and project highlights — Update in Admin Dashboard.]',
  '[Company Registered Office Address — Update in Admin]',
  '[City, State, India — Update in Admin]',
  '[+91 Primary Contact Number]',
  '[+91 Secondary Contact Number]',
  '[contact@yprgroups.com]',
  'Monday – Saturday: 9:30 AM – 6:30 PM'
where not exists (select 1 from public.company_info);

insert into public.services (slug, title, short_title, tagline, short_description, hero_image_url, hero_image_alt, display_order)
values
  ('construction-building-works', 'Construction & Building Works', 'Construction & Building', 'End-to-End Civil Engineering & Turnkey Execution', 'Turnkey residential, commercial, and institutional building construction executed with structural discipline and site supervision.', '/images/services/construction-building.jpg', 'Residential and commercial building construction by YPR GROUPS', 1),
  ('temple-construction', 'Temple Construction', 'Temple Construction', 'Sacred Architecture Rooted in Traditional Agama & Shilpa Principles', 'Authentic stone and traditional temple architecture, gopurams, mandapams, and sanctum restoration crafted by master artisans.', '/images/services/temple-construction.jpg', 'Traditional carved stone temple gopuram and mandapam by YPR GROUPS', 2),
  ('stone-sculptures-idols', 'Stone Sculptures & Idols', 'Stone Sculptures & Idols', 'Hand-Carved Granite & Natural Stone Murtis and Architectural Art', 'Custom hand-carved temple deities, monolithic idols, carved pillars, and architectural stone sculptures in black granite and natural stone.', '/images/services/stone-sculptures.jpg', 'Hand-carved black granite temple sculpture and pillar by YPR GROUPS', 3),
  ('architectural-design', 'Architectural Design', 'Architectural Design', 'Functional Space Planning, 3D Visualization & Structural Blueprints', 'Comprehensive architectural planning, Vastu-aligned layouts, 3D elevation concepts, and working construction drawings.', '/images/services/architectural-design.jpg', 'Architectural blueprints and material studio by YPR GROUPS', 4),
  ('real-estate', 'Real Estate', 'Real Estate', 'Transparent Property Development, Land Advisory & Plot Ventures', 'Residential layouts, commercial property development, land acquisition guidance, and transparent real estate transactions.', '/images/services/real-estate.jpg', 'Planned residential layout and real estate development by YPR GROUPS', 5),
  ('transportation-earth-movers', 'Transportation & Earth Movers', 'Transportation & Earth Movers', 'Heavy Equipment Fleet, Site Grading & Material Logistics', 'Excavators, JCBs, tippers, site clearance, bulk aggregate haulage, and heavy construction logistics on schedule.', '/images/services/earth-movers.jpg', 'Excavator and construction transport logistics by YPR GROUPS', 6),
  ('finance-services', 'Finance Services', 'Finance Services', 'Structured Project Funding Advisory & Financial Facilitation', 'Practical guidance on construction finance, property loan facilitation, business capital planning, and structured financial coordination.', '/images/services/finance-services.jpg', 'Corporate financial advisory desk at YPR GROUPS', 7),
  ('catering-services', 'Catering Services', 'Catering Services', 'Hygienic Traditional & Corporate Event Catering', 'Full-service culinary catering for temple ceremonies, housewarmings, weddings, corporate gatherings, and large community events.', '/images/services/catering-services.jpg', 'Traditional and corporate catering setup by YPR GROUPS', 8)
on conflict (slug) do nothing;

-- Note: To grant an authenticated user Admin Dashboard access, run after creating the user in Supabase Auth:
-- insert into public.admin_profiles (id, email, full_name, role, is_active)
-- values ('<AUTH_USER_UUID>', '<ADMIN_EMAIL>', 'YPR Admin', 'super_admin', true);
