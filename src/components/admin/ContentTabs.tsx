"use client";

import { useState, type FormEvent } from "react";
import { Plus, Trash2, Upload } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { uploadMediaToBucket } from "./storage-upload";
import type {
  CompanyInfoRecord,
  GalleryItemRecord,
  ServiceRecord,
  TestimonialRecord,
} from "@/types/database";

export function GalleryTab({
  initialItems,
  onRefresh,
}: {
  initialItems: GalleryItemRecord[];
  onRefresh: () => Promise<void>;
}) {
  const [items, setItems] = useState<GalleryItemRecord[]>(initialItems);
  const [title, setTitle] = useState("");
  const [category, setCategory] =
    useState<GalleryItemRecord["category"]>("Construction");
  const [mediaType, setMediaType] = useState<"image" | "video">("image");
  const [mediaUrl, setMediaUrl] = useState("");
  const [altText, setAltText] = useState("");
  const [description, setDescription] = useState("");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  const reload = async () => {
    const supabase = createClient();
    if (!supabase) return;
    const { data } = await supabase
      .from("gallery_items")
      .select("*")
      .order("created_at", { ascending: false });
    if (data) setItems(data as GalleryItemRecord[]);
    await onRefresh();
  };

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setUploading(true);
    setMsg("");
    const { url, error } = await uploadMediaToBucket("gallery-media", file, category);
    setUploading(false);
    if (error || !url) {
      setMsg(`Upload error: ${error}`);
      return;
    }
    setMediaUrl(url);
    if (!altText) setAltText(title || file.name);
    setMsg("Media uploaded to Supabase Storage.");
  };

  const handleAdd = async (e: FormEvent) => {
    e.preventDefault();
    const supabase = createClient();
    if (!supabase) return;
    setSaving(true);
    setMsg("");

    const { error } = await supabase.from("gallery_items").insert({
      title: title.trim(),
      category,
      media_type: mediaType,
      media_url: mediaUrl.trim(),
      alt_text: altText.trim(),
      description: description.trim(),
      is_published: true,
    });

    setSaving(false);
    if (error) {
      setMsg(`Save error: ${error.message}`);
      return;
    }
    setTitle("");
    setMediaUrl("");
    setAltText("");
    setDescription("");
    setMsg("Gallery item published.");
    await reload();
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this gallery item?")) return;
    const supabase = createClient();
    if (!supabase) return;
    await supabase.from("gallery_items").delete().eq("id", id);
    await reload();
  };

  return (
    <div className="space-y-8">
      {msg && (
        <div className="border border-[#4B3828]/30 bg-[#F5F2EC] px-4 py-3 text-xs text-[#171717]">
          {msg}
        </div>
      )}

      <form
        onSubmit={handleAdd}
        className="bg-[#FFFFFF] border border-[#171717]/12 p-6 sm:p-8 space-y-4"
      >
        <h2 className="font-serif text-2xl font-medium text-[#171717]">
          Upload Gallery Image or Video
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <input
            type="text"
            required
            placeholder="Title *"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border border-[#171717]/20 px-3 py-2 text-sm"
          />
          <select
            value={category}
            onChange={(e) =>
              setCategory(e.target.value as GalleryItemRecord["category"])
            }
            className="border border-[#171717]/20 px-3 py-2 text-sm bg-[#FFFFFF]"
          >
            <option value="Construction">Construction</option>
            <option value="Temples">Temples</option>
            <option value="Stone Sculptures">Stone Sculptures</option>
            <option value="Architecture">Architecture</option>
            <option value="Real Estate">Real Estate</option>
            <option value="Earth Movers">Earth Movers</option>
            <option value="Events & Videos">Events &amp; Videos</option>
          </select>
          <select
            value={mediaType}
            onChange={(e) => setMediaType(e.target.value as "image" | "video")}
            className="border border-[#171717]/20 px-3 py-2 text-sm bg-[#FFFFFF]"
          >
            <option value="image">Image</option>
            <option value="video">Video</option>
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex gap-2">
            <input
              type="text"
              required
              placeholder="Media URL or upload *"
              value={mediaUrl}
              onChange={(e) => setMediaUrl(e.target.value)}
              className="flex-1 border border-[#171717]/20 px-3 py-2 text-sm"
            />
            <label className="inline-flex items-center gap-1.5 border border-[#4B3828] px-3 py-2 text-xs font-semibold text-[#4B3828] cursor-pointer">
              <Upload className="h-3.5 w-3.5" />
              <span>{uploading ? "..." : "Upload"}</span>
              <input
                type="file"
                accept={mediaType === "video" ? "video/*" : "image/*"}
                className="hidden"
                onChange={(e) => handleFile(e.target.files?.[0])}
              />
            </label>
          </div>
          <input
            type="text"
            placeholder="SEO Alt Text"
            value={altText}
            onChange={(e) => setAltText(e.target.value)}
            className="border border-[#171717]/20 px-3 py-2 text-sm"
          />
        </div>

        <input
          type="text"
          placeholder="Short description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full border border-[#171717]/20 px-3 py-2 text-sm"
        />

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 bg-[#4B3828] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFFFFF] hover:bg-[#806448] cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>{saving ? "Publishing..." : "Add to Gallery"}</span>
        </button>
      </form>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-[#FFFFFF] border border-[#171717]/12 p-4 flex items-center justify-between gap-4"
          >
            <div>
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#806448]">
                {item.category} &bull; {item.media_type}
              </p>
              <p className="font-medium text-sm text-[#171717] mt-1">
                {item.title}
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleDelete(item.id)}
              aria-label="Delete gallery item"
              className="p-2 text-[#68645E] hover:text-[#171717] cursor-pointer"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TestimonialsTab({
  initialTestimonials,
  onRefresh,
}: {
  initialTestimonials: TestimonialRecord[];
  onRefresh: () => Promise<void>;
}) {
  const [reviews, setReviews] = useState<TestimonialRecord[]>(initialTestimonials);
  const [clientName, setClientName] = useState("");
  const [clientRole, setClientRole] = useState("");
  const [location, setLocation] = useState("");
  const [quote, setQuote] = useState("");
  const [rating, setRating] = useState(5);
  const [featured, setFeatured] = useState(true);
  const [msg, setMsg] = useState("");

  const reload = async () => {
    const supabase = createClient();
    if (!supabase) return;
    const { data } = await supabase
      .from("testimonials")
      .select("*")
      .order("created_at", { ascending: false });
    if (data) setReviews(data as TestimonialRecord[]);
    await onRefresh();
  };

  const handleAdd = async (e: FormEvent) => {
    e.preventDefault();
    const supabase = createClient();
    if (!supabase) return;
    const { error } = await supabase.from("testimonials").insert({
      client_name: clientName.trim(),
      client_role: clientRole.trim(),
      location: location.trim(),
      quote: quote.trim(),
      rating,
      is_featured: featured,
      is_published: true,
    });
    if (error) {
      setMsg(`Error: ${error.message}`);
      return;
    }
    setClientName("");
    setClientRole("");
    setLocation("");
    setQuote("");
    setMsg("Testimonial saved.");
    await reload();
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this testimonial?")) return;
    const supabase = createClient();
    if (!supabase) return;
    await supabase.from("testimonials").delete().eq("id", id);
    await reload();
  };

  return (
    <div className="space-y-8">
      {msg && (
        <div className="border border-[#4B3828]/30 bg-[#F5F2EC] px-4 py-3 text-xs text-[#171717]">
          {msg}
        </div>
      )}

      <form
        onSubmit={handleAdd}
        className="bg-[#FFFFFF] border border-[#171717]/12 p-6 sm:p-8 space-y-4"
      >
        <h2 className="font-serif text-2xl font-medium text-[#171717]">
          Add Verified Client Testimonial
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <input
            type="text"
            required
            placeholder="Client Name *"
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            className="border border-[#171717]/20 px-3 py-2 text-sm"
          />
          <input
            type="text"
            placeholder="Project / Role (e.g. Homeowner, Temple Committee)"
            value={clientRole}
            onChange={(e) => setClientRole(e.target.value)}
            className="border border-[#171717]/20 px-3 py-2 text-sm"
          />
          <input
            type="text"
            placeholder="City / Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="border border-[#171717]/20 px-3 py-2 text-sm"
          />
        </div>
        <textarea
          required
          rows={3}
          placeholder="Client feedback quote *"
          value={quote}
          onChange={(e) => setQuote(e.target.value)}
          className="w-full border border-[#171717]/20 px-3 py-2 text-sm"
        />
        <div className="flex flex-wrap items-center gap-6">
          <label className="text-xs text-[#171717] flex items-center gap-2">
            <span>Rating:</span>
            <select
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              className="border border-[#171717]/20 px-2 py-1 text-xs"
            >
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>
                  {n} Stars
                </option>
              ))}
            </select>
          </label>
          <label className="inline-flex items-center gap-2 text-xs cursor-pointer">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
            />
            <span>Feature on Homepage</span>
          </label>
        </div>
        <button
          type="submit"
          className="inline-flex items-center gap-2 bg-[#4B3828] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFFFFF] hover:bg-[#806448] cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Publish Testimonial</span>
        </button>
      </form>

      <div className="space-y-4">
        {reviews.map((rev) => (
          <div
            key={rev.id}
            className="bg-[#FFFFFF] border border-[#171717]/12 p-5 flex items-start justify-between gap-4"
          >
            <div>
              <p className="text-sm text-[#171717]">&ldquo;{rev.quote}&rdquo;</p>
              <p className="text-xs text-[#68645E] mt-2">
                {rev.client_name}
                {rev.client_role ? ` • ${rev.client_role}` : ""}
                {rev.location ? ` • ${rev.location}` : ""}
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleDelete(rev.id)}
              className="p-2 text-[#68645E] hover:text-[#171717] cursor-pointer"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ServicesTab({
  initialServices,
  onRefresh,
}: {
  initialServices: ServiceRecord[];
  onRefresh: () => Promise<void>;
}) {
  const [services, setServices] = useState<ServiceRecord[]>(initialServices);
  const [selectedSlug, setSelectedSlug] = useState(
    initialServices[0]?.slug || ""
  );
  const current = services.find((s) => s.slug === selectedSlug) || services[0];

  const [tagline, setTagline] = useState(current?.tagline || "");
  const [shortDesc, setShortDesc] = useState(current?.short_description || "");
  const [overview, setOverview] = useState(current?.overview || "");
  const [seoTitle, setSeoTitle] = useState(current?.seo_title || "");
  const [seoDesc, setSeoDesc] = useState(current?.seo_description || "");
  const [heroUrl, setHeroUrl] = useState(current?.hero_image_url || "");
  const [msg, setMsg] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSelect = (slug: string) => {
    setSelectedSlug(slug);
    const match = services.find((s) => s.slug === slug);
    if (match) {
      setTagline(match.tagline);
      setShortDesc(match.short_description);
      setOverview(match.overview);
      setSeoTitle(match.seo_title);
      setSeoDesc(match.seo_description);
      setHeroUrl(match.hero_image_url);
      setMsg("");
    }
  };

  const handleHeroUpload = async (file: File | undefined) => {
    if (!file || !current) return;
    const { url, error } = await uploadMediaToBucket(
      "service-media",
      file,
      current.slug
    );
    if (error || !url) {
      setMsg(`Upload failed: ${error}`);
      return;
    }
    setHeroUrl(url);
    setMsg("Service image uploaded.");
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!current) return;
    const supabase = createClient();
    if (!supabase) return;
    setSaving(true);

    const { error } = await supabase.from("services").upsert(
      {
        slug: current.slug,
        title: current.title,
        short_title: current.short_title,
        tagline,
        short_description: shortDesc,
        overview,
        hero_image_url: heroUrl,
        seo_title: seoTitle,
        seo_description: seoDesc,
        display_order: current.display_order,
        is_active: true,
      },
      { onConflict: "slug" }
    );

    setSaving(false);
    if (error) {
      setMsg(`Error saving service: ${error.message}`);
      return;
    }
    setServices((prev) =>
      prev.map((s) =>
        s.slug === current.slug
          ? {
              ...s,
              tagline,
              short_description: shortDesc,
              overview,
              hero_image_url: heroUrl,
              seo_title: seoTitle,
              seo_description: seoDesc,
            }
          : s
      )
    );
    setMsg(`Updated ${current.title}.`);
    await onRefresh();
  };

  return (
    <div className="bg-[#FFFFFF] border border-[#171717]/12 p-6 sm:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#171717]/10 pb-4">
        <h2 className="font-serif text-2xl font-medium text-[#171717]">
          Manage Service Information
        </h2>
        <select
          value={selectedSlug}
          onChange={(e) => handleSelect(e.target.value)}
          className="border border-[#171717]/20 px-3 py-2 text-sm bg-[#FFFFFF]"
        >
          {services.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.title}
            </option>
          ))}
        </select>
      </div>

      {msg && (
        <div className="border border-[#4B3828]/30 bg-[#F5F2EC] px-4 py-3 text-xs text-[#171717]">
          {msg}
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-4">
        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4B3828] mb-1.5">
            Tagline
          </label>
          <input
            type="text"
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            className="w-full border border-[#171717]/20 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4B3828] mb-1.5">
            Card Short Description
          </label>
          <textarea
            rows={2}
            value={shortDesc}
            onChange={(e) => setShortDesc(e.target.value)}
            className="w-full border border-[#171717]/20 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4B3828] mb-1.5">
            Service Page Introduction
          </label>
          <textarea
            rows={3}
            value={overview}
            onChange={(e) => setOverview(e.target.value)}
            className="w-full border border-[#171717]/20 px-3 py-2 text-sm"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4B3828] mb-1.5">
              Hero Image URL or Upload
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={heroUrl}
                onChange={(e) => setHeroUrl(e.target.value)}
                className="flex-1 border border-[#171717]/20 px-3 py-2 text-sm"
              />
              <label className="inline-flex items-center gap-1.5 border border-[#4B3828] px-3 py-2 text-xs font-semibold text-[#4B3828] cursor-pointer">
                <Upload className="h-3.5 w-3.5" />
                <span>Upload</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleHeroUpload(e.target.files?.[0])}
                />
              </label>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4B3828] mb-1.5">
              SEO Title
            </label>
            <input
              type="text"
              value={seoTitle}
              onChange={(e) => setSeoTitle(e.target.value)}
              className="w-full border border-[#171717]/20 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4B3828] mb-1.5">
            SEO Meta Description
          </label>
          <textarea
            rows={2}
            value={seoDesc}
            onChange={(e) => setSeoDesc(e.target.value)}
            className="w-full border border-[#171717]/20 px-3 py-2 text-sm"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="bg-[#4B3828] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFFFFF] hover:bg-[#806448] cursor-pointer"
        >
          {saving ? "Saving..." : "Save Service Details"}
        </button>
      </form>
    </div>
  );
}

export function CompanyInfoTab({
  initialCompany,
  onRefresh,
}: {
  initialCompany: CompanyInfoRecord;
  onRefresh: () => Promise<void>;
}) {
  const [form, setForm] = useState<CompanyInfoRecord>(initialCompany);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    const supabase = createClient();
    if (!supabase) return;
    setSaving(true);
    setMsg("");

    const payload = {
      company_name: form.company_name,
      tagline: form.tagline,
      short_description: form.short_description,
      about_profile: form.about_profile,
      vision: form.vision,
      mission: form.mission,
      founder_name: form.founder_name,
      founder_role: form.founder_role,
      founder_bio: form.founder_bio,
      experience_summary: form.experience_summary,
      address: form.address,
      city_region: form.city_region,
      phone_primary: form.phone_primary,
      phone_secondary: form.phone_secondary,
      email: form.email,
      whatsapp_number: form.whatsapp_number,
      office_hours: form.office_hours,
      google_maps_embed_url: form.google_maps_embed_url,
      instagram_url: form.instagram_url,
      facebook_url: form.facebook_url,
      linkedin_url: form.linkedin_url,
      youtube_url: form.youtube_url,
    };

    const isExistingUuid =
      form.id && form.id !== "default-company-info" && form.id.length > 20;

    const { data, error } = isExistingUuid
      ? await supabase
          .from("company_info")
          .update(payload)
          .eq("id", form.id)
          .select()
          .single()
      : await supabase.from("company_info").insert(payload).select().single();

    setSaving(false);
    if (error) {
      setMsg(`Save error: ${error.message}`);
      return;
    }
    if (data) setForm(data as CompanyInfoRecord);
    setMsg("Company information updated successfully.");
    await onRefresh();
  };

  const field = (
    label: string,
    key: keyof CompanyInfoRecord,
    multiline = false
  ) => (
    <div>
      <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4B3828] mb-1.5">
        {label}
      </label>
      {multiline ? (
        <textarea
          rows={3}
          value={String(form[key] || "")}
          onChange={(e) => setForm((prev) => ({ ...prev, [key]: e.target.value }))}
          className="w-full border border-[#171717]/20 px-3 py-2 text-sm"
        />
      ) : (
        <input
          type="text"
          value={String(form[key] || "")}
          onChange={(e) => setForm((prev) => ({ ...prev, [key]: e.target.value }))}
          className="w-full border border-[#171717]/20 px-3 py-2 text-sm"
        />
      )}
    </div>
  );

  return (
    <form
      onSubmit={handleSave}
      className="bg-[#FFFFFF] border border-[#171717]/12 p-6 sm:p-8 space-y-6"
    >
      <h2 className="font-serif text-2xl font-medium text-[#171717] border-b border-[#171717]/10 pb-4">
        Update Company Profile &amp; Contact Information
      </h2>

      {msg && (
        <div className="border border-[#4B3828]/30 bg-[#F5F2EC] px-4 py-3 text-xs text-[#171717]">
          {msg}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {field("Company Name", "company_name")}
        {field("Tagline", "tagline")}
      </div>
      {field("Short Corporate Description", "short_description", true)}
      {field("Full About Us Profile", "about_profile", true)}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {field("Vision Statement", "vision", true)}
        {field("Mission Statement", "mission", true)}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {field("Founder Name", "founder_name")}
        {field("Founder Role", "founder_role")}
      </div>
      {field("Founder Introduction Bio", "founder_bio", true)}
      {field("Verified Experience & Achievements", "experience_summary", true)}

      <div className="border-t border-[#171717]/10 pt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {field("Office Address", "address")}
        {field("City / Region", "city_region")}
        {field("Primary Phone", "phone_primary")}
        {field("Secondary Phone", "phone_secondary")}
        {field("Corporate Email", "email")}
        {field("WhatsApp Number (digits with country code)", "whatsapp_number")}
        {field("Office Hours", "office_hours")}
        {field("Google Maps Embed URL (https://...)", "google_maps_embed_url")}
      </div>

      <div className="border-t border-[#171717]/10 pt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {field("Instagram URL", "instagram_url")}
        {field("Facebook URL", "facebook_url")}
        {field("LinkedIn URL", "linkedin_url")}
        {field("YouTube URL", "youtube_url")}
      </div>

      <button
        type="submit"
        disabled={saving}
        className="bg-[#4B3828] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FFFFFF] hover:bg-[#806448] cursor-pointer"
      >
        {saving ? "Saving Changes..." : "Save Company Information"}
      </button>
    </form>
  );
}
