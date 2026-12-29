import { createClient } from "@/lib/supabase/client";

export type YprBucket =
  | "project-media"
  | "gallery-media"
  | "service-media"
  | "company-assets";

export async function uploadMediaToBucket(
  bucket: YprBucket,
  file: File,
  folder = "uploads"
): Promise<{ url: string | null; error: string | null }> {
  const supabase = createClient();
  if (!supabase) {
    return { url: null, error: "Supabase client is not configured." };
  }

  const ext = file.name.split(".").pop()?.toLowerCase() || "bin";
  const safeBase = file.name
    .replace(/\.[^/.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .slice(0, 48);
  const path = `${folder}/${Date.now()}-${safeBase}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from(bucket)
    .upload(path, file, {
      cacheControl: "3600",
      upsert: false,
    });

  if (uploadError) {
    return { url: null, error: uploadError.message };
  }

  const { data } = supabase.storage.from(bucket).getPublicUrl(path);
  return { url: data.publicUrl, error: null };
}
