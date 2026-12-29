import { createServerSupabaseClient } from "./server";
import { isSupabaseConfigured } from "./config";

export interface AdminSession {
  configured: boolean;
  userId: string | null;
  email: string | null;
  isAuthorizedAdmin: boolean;
  fullName: string;
  role: string;
}

export async function getAdminSession(): Promise<AdminSession> {
  if (!isSupabaseConfigured()) {
    return {
      configured: false,
      userId: null,
      email: null,
      isAuthorizedAdmin: false,
      fullName: "",
      role: "",
    };
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return {
      configured: false,
      userId: null,
      email: null,
      isAuthorizedAdmin: false,
      fullName: "",
      role: "",
    };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      configured: true,
      userId: null,
      email: null,
      isAuthorizedAdmin: false,
      fullName: "",
      role: "",
    };
  }

  const { data: profile } = await supabase
    .from("admin_profiles")
    .select("full_name, role, is_active")
    .eq("id", user.id)
    .eq("is_active", true)
    .maybeSingle();

  return {
    configured: true,
    userId: user.id,
    email: user.email || null,
    isAuthorizedAdmin: Boolean(profile),
    fullName: profile?.full_name || "Administrator",
    role: profile?.role || "",
  };
}
