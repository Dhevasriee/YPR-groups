"use client";

import { useState, type FormEvent } from "react";
import { Plus, Trash2, Upload, Edit3 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { uploadMediaToBucket } from "./storage-upload";
import type { ProjectRecord, ProjectStatus, ServiceRecord } from "@/types/database";

interface ProjectsTabProps {
  initialProjects: ProjectRecord[];
  services: ServiceRecord[];
  onRefresh: () => Promise<void>;
}

const EMPTY_FORM = {
  id: "",
  title: "",
  slug: "",
  category: "Construction & Building Works",
  status: "ongoing" as ProjectStatus,
  location: "",
  client_name: "",
  completion_year: "",
  short_summary: "",
  description: "",
  cover_image_url: "",
  cover_image_alt: "",
  is_featured: false,
  is_published: true,
};

export function ProjectsTab({
  initialProjects,
  services,
  onRefresh,
}: ProjectsTabProps) {
  const [projects, setProjects] = useState<ProjectRecord[]>(initialProjects);
  const [form, setForm] = useState(EMPTY_FORM);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  // Extra media upload for selected project
  const [mediaProjectId, setMediaProjectId] = useState("");
  const [mediaType, setMediaType] = useState<"image" | "video">("image");
  const [mediaCaption, setMediaCaption] = useState("");
  const [mediaUploading, setMediaUploading] = useState(false);

  const reloadProjects = async () => {
    const supabase = createClient();
    if (!supabase) return;
    const { data } = await supabase
      .from("projects")
      .select("*")
      .order("display_order", { ascending: true })
      .order("created_at", { ascending: false });
    if (data) setProjects(data as ProjectRecord[]);
    await onRefresh();
  };

  const generateSlug = (title: string) =>
    title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");

  const handleCoverUpload = async (file: File | undefined) => {
    if (!file) return;
    setUploading(true);
    setMessage("");
    const { url, error } = await uploadMediaToBucket("project-media", file, "covers");
    setUploading(false);
    if (error || !url) {
      setMessage(`Upload failed: ${error || "Unknown error"}`);
      return;
    }
    setForm((prev) => ({
      ...prev,
      cover_image_url: url,
      cover_image_alt: prev.cover_image_alt || prev.title || file.name,
    }));
    setMessage("Cover image uploaded to Supabase Storage.");
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    const supabase = createClient();
    if (!supabase) return;
    setSaving(true);
    setMessage("");

    const slug = form.slug.trim() || generateSlug(form.title);
    const matchedService = services.find((s) => s.title === form.category);

    const payload = {
      title: form.title.trim(),
      slug,
      category: form.category,
      service_id: matchedService?.id?.startsWith("static-")
        ? null
        : matchedService?.id || null,
      status: form.status,
      location: form.location.trim(),
      client_name: form.client_name.trim(),
      completion_year: form.completion_year.trim(),
      short_summary: form.short_summary.trim(),
      description: form.description.trim(),
      cover_image_url: form.cover_image_url.trim(),
      cover_image_alt: form.cover_image_alt.trim(),
      is_featured: form.is_featured,
      is_published: form.is_published,
    };

    const { error } = form.id
      ? await supabase.from("projects").update(payload).eq("id", form.id)
      : await supabase.from("projects").insert(payload);

    setSaving(false);
    if (error) {
      setMessage(`Error saving project: ${error.message}`);
      return;
    }

    setForm(EMPTY_FORM);
    setMessage(form.id ? "Project updated." : "Project added.");
    await reloadProjects();
  };

  const handleEdit = (p: ProjectRecord) => {
    setForm({
      id: p.id,
      title: p.title,
      slug: p.slug,
      category: p.category,
      status: p.status,
      location: p.location,
      client_name: p.client_name,
      completion_year: p.completion_year,
      short_summary: p.short_summary,
      description: p.description,
      cover_image_url: p.cover_image_url,
      cover_image_alt: p.cover_image_alt,
      is_featured: p.is_featured,
      is_published: p.is_published,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this project and its attached media?")) return;
    const supabase = createClient();
    if (!supabase) return;
    const { error } = await supabase.from("projects").delete().eq("id", id);
    if (error) {
      setMessage(`Delete error: ${error.message}`);
      return;
    }
    setMessage("Project deleted.");
    await reloadProjects();
  };

  const handleProjectMediaUpload = async (file: File | undefined) => {
    if (!file || !mediaProjectId) return;
    const supabase = createClient();
    if (!supabase) return;
    setMediaUploading(true);
    setMessage("");

    const { url, error } = await uploadMediaToBucket(
      "project-media",
      file,
      `projects/${mediaProjectId}`
    );
    if (error || !url) {
      setMediaUploading(false);
      setMessage(`Media upload failed: ${error}`);
      return;
    }

    const { error: insertErr } = await supabase.from("project_media").insert({
      project_id: mediaProjectId,
      media_type: mediaType,
      media_url: url,
      alt_text: mediaCaption || file.name,
      caption: mediaCaption,
    });

    setMediaUploading(false);
    if (insertErr) {
      setMessage(`Error linking media: ${insertErr.message}`);
      return;
    }
    setMediaCaption("");
    setMessage("Project photo/video uploaded and linked.");
  };

  return (
    <div className="space-y-10">
      {message && (
        <div className="border border-[#4B3828]/30 bg-[#F5F2EC] px-4 py-3 text-xs text-[#171717]">
          {message}
        </div>
      )}

      {/* Create / Edit Project Form */}
      <form
        onSubmit={handleSave}
        className="bg-[#FFFFFF] border border-[#171717]/12 p-6 sm:p-8 space-y-5"
      >
        <div className="flex items-center justify-between border-b border-[#171717]/10 pb-4">
          <h2 className="font-serif text-2xl font-medium text-[#171717]">
            {form.id ? "Edit Project" : "Add New Project"}
          </h2>
          {form.id && (
            <button
              type="button"
              onClick={() => setForm(EMPTY_FORM)}
              className="text-xs uppercase tracking-[0.14em] text-[#806448] cursor-pointer"
            >
              Cancel Edit
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4B3828] mb-1.5">
              Project Title *
            </label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  title: e.target.value,
                  slug: prev.id ? prev.slug : generateSlug(e.target.value),
                }))
              }
              className="w-full border border-[#171717]/20 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4B3828] mb-1.5">
              URL Slug *
            </label>
            <input
              type="text"
              required
              value={form.slug}
              onChange={(e) => setForm((prev) => ({ ...prev, slug: e.target.value }))}
              className="w-full border border-[#171717]/20 px-3 py-2 text-sm font-mono"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4B3828] mb-1.5">
              Category *
            </label>
            <select
              value={form.category}
              onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
              className="w-full border border-[#171717]/20 px-3 py-2 text-sm bg-[#FFFFFF]"
            >
              {services.map((s) => (
                <option key={s.slug} value={s.title}>
                  {s.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4B3828] mb-1.5">
              Status *
            </label>
            <select
              value={form.status}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, status: e.target.value as ProjectStatus }))
              }
              className="w-full border border-[#171717]/20 px-3 py-2 text-sm bg-[#FFFFFF]"
            >
              <option value="ongoing">Ongoing</option>
              <option value="completed">Completed</option>
              <option value="upcoming">Upcoming</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4B3828] mb-1.5">
              Location
            </label>
            <input
              type="text"
              value={form.location}
              onChange={(e) => setForm((prev) => ({ ...prev, location: e.target.value }))}
              className="w-full border border-[#171717]/20 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4B3828] mb-1.5">
              Completion Year / Stage
            </label>
            <input
              type="text"
              value={form.completion_year}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, completion_year: e.target.value }))
              }
              className="w-full border border-[#171717]/20 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4B3828] mb-1.5">
              Cover Image URL or Upload
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={form.cover_image_url}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, cover_image_url: e.target.value }))
                }
                placeholder="https://... or upload image"
                className="flex-1 border border-[#171717]/20 px-3 py-2 text-sm"
              />
              <label className="inline-flex items-center gap-1.5 border border-[#4B3828] px-3 py-2 text-xs font-semibold text-[#4B3828] hover:bg-[#F5F2EC] cursor-pointer">
                <Upload className="h-3.5 w-3.5" />
                <span>{uploading ? "..." : "Upload"}</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleCoverUpload(e.target.files?.[0])}
                />
              </label>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4B3828] mb-1.5">
              Client Name (Optional)
            </label>
            <input
              type="text"
              value={form.client_name}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, client_name: e.target.value }))
              }
              className="w-full border border-[#171717]/20 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4B3828] mb-1.5">
            Short Summary
          </label>
          <input
            type="text"
            value={form.short_summary}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, short_summary: e.target.value }))
            }
            className="w-full border border-[#171717]/20 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4B3828] mb-1.5">
            Full Project Description
          </label>
          <textarea
            rows={4}
            value={form.description}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, description: e.target.value }))
            }
            className="w-full border border-[#171717]/20 px-3 py-2 text-sm"
          />
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <label className="inline-flex items-center gap-2 text-xs text-[#171717] cursor-pointer">
            <input
              type="checkbox"
              checked={form.is_featured}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, is_featured: e.target.checked }))
              }
            />
            <span>Feature on Homepage</span>
          </label>
          <label className="inline-flex items-center gap-2 text-xs text-[#171717] cursor-pointer">
            <input
              type="checkbox"
              checked={form.is_published}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, is_published: e.target.checked }))
              }
            />
            <span>Published on Public Website</span>
          </label>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 bg-[#4B3828] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFFFFF] hover:bg-[#806448] disabled:opacity-60 cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>{saving ? "Saving..." : form.id ? "Update Project" : "Add Project"}</span>
        </button>
      </form>

      {/* Attach Additional Photos / Videos to Existing Project */}
      {projects.length > 0 && (
        <div className="bg-[#FFFFFF] border border-[#171717]/12 p-6 sm:p-8 space-y-4">
          <h3 className="font-serif text-xl font-medium text-[#171717]">
            Upload Additional Project Photos or Videos
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-end">
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4B3828] mb-1.5">
                Select Project
              </label>
              <select
                value={mediaProjectId}
                onChange={(e) => setMediaProjectId(e.target.value)}
                className="w-full border border-[#171717]/20 px-3 py-2 text-sm bg-[#FFFFFF]"
              >
                <option value="">Choose project...</option>
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4B3828] mb-1.5">
                Media Type
              </label>
              <select
                value={mediaType}
                onChange={(e) => setMediaType(e.target.value as "image" | "video")}
                className="w-full border border-[#171717]/20 px-3 py-2 text-sm bg-[#FFFFFF]"
              >
                <option value="image">Image</option>
                <option value="video">Video</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4B3828] mb-1.5">
                Caption
              </label>
              <input
                type="text"
                value={mediaCaption}
                onChange={(e) => setMediaCaption(e.target.value)}
                placeholder="Stage or detail caption"
                className="w-full border border-[#171717]/20 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="inline-flex w-full items-center justify-center gap-2 border border-[#4B3828] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#4B3828] hover:bg-[#F5F2EC] cursor-pointer">
                <Upload className="h-3.5 w-3.5" />
                <span>{mediaUploading ? "Uploading..." : "Select & Upload"}</span>
                <input
                  type="file"
                  accept={mediaType === "video" ? "video/*" : "image/*"}
                  disabled={!mediaProjectId || mediaUploading}
                  className="hidden"
                  onChange={(e) => handleProjectMediaUpload(e.target.files?.[0])}
                />
              </label>
            </div>
          </div>
        </div>
      )}

      {/* Existing Projects List */}
      <div className="bg-[#FFFFFF] border border-[#171717]/12 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#F5F2EC] border-b border-[#171717]/12 text-[11px] uppercase tracking-[0.16em] text-[#4B3828]">
            <tr>
              <th className="p-4">Title</th>
              <th className="p-4">Category</th>
              <th className="p-4">Status</th>
              <th className="p-4">Location</th>
              <th className="p-4">Visibility</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#171717]/10">
            {projects.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-6 text-center text-[#68645E]">
                  No projects created yet.
                </td>
              </tr>
            ) : (
              projects.map((p) => (
                <tr key={p.id}>
                  <td className="p-4 font-medium text-[#171717]">{p.title}</td>
                  <td className="p-4 text-[#68645E]">{p.category}</td>
                  <td className="p-4 uppercase text-xs text-[#4B3828]">{p.status}</td>
                  <td className="p-4 text-[#68645E]">{p.location || "—"}</td>
                  <td className="p-4 text-xs">
                    {p.is_published ? "Published" : "Draft"}
                    {p.is_featured ? " • Featured" : ""}
                  </td>
                  <td className="p-4 text-right space-x-3">
                    <button
                      type="button"
                      onClick={() => handleEdit(p)}
                      className="inline-flex items-center gap-1 text-xs text-[#4B3828] hover:underline cursor-pointer"
                    >
                      <Edit3 className="h-3.5 w-3.5" /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(p.id)}
                      className="inline-flex items-center gap-1 text-xs text-[#68645E] hover:text-[#171717] cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
