"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, AlertCircle, ArrowLeft } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export default function AdminLoginPage() {
  const router = useRouter();
  const configured = isSupabaseConfigured();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const supabase = createClient();
    if (!supabase) return;
    supabase.auth.getUser().then(({ data }) => {
      if (data?.user) {
        router.replace("/admin");
      }
    });
  }, [router]);

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const supabase = createClient();
    if (!supabase) {
      setError("Supabase environment variables are not configured.");
      setLoading(false);
      return;
    }

    const { error: authError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (authError) {
      setError(authError.message);
      setLoading(false);
      return;
    }

    router.push("/admin");
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-[#F5F2EC] flex flex-col justify-center px-4 py-12">
      <div className="mx-auto w-full max-w-md space-y-8">
        <div className="flex flex-col items-center text-center space-y-4">
          <BrandLogo />
          <div>
            <h1 className="font-serif text-3xl font-medium text-[#171717]">
              Admin Dashboard Login
            </h1>
            <p className="text-xs text-[#68645E] mt-1">
              Authorized YPR GROUPS personnel only
            </p>
          </div>
        </div>

        <div className="bg-[#FFFFFF] border border-[#171717]/15 p-8 space-y-6">
          {!configured ? (
            <div className="space-y-4 text-sm text-[#68645E]">
              <div className="flex items-start gap-3 border border-[#806448]/40 bg-[#F5F2EC] p-4 text-[#171717]">
                <AlertCircle className="h-5 w-5 text-[#4B3828] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Supabase Not Connected</p>
                  <p className="text-xs text-[#68645E] mt-1">
                    Add <code className="text-[#4B3828]">NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
                    <code className="text-[#4B3828]">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to{" "}
                    <code className="text-[#4B3828]">.env.local</code> (or Vercel project settings),
                    and run <code className="text-[#4B3828]">supabase/schema.sql</code>.
                  </p>
                </div>
              </div>
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#4B3828]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Return to Website
              </Link>
            </div>
          ) : (
            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label
                  htmlFor="admin-email"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#4B3828] mb-2"
                >
                  Admin Email
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@yprgroups.com"
                  className="w-full border border-[#171717]/20 bg-[#FFFFFF] px-4 py-3 text-sm text-[#171717] focus:border-[#4B3828] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#4B3828] mb-2"
                >
                  Password
                </label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full border border-[#171717]/20 bg-[#FFFFFF] px-4 py-3 text-sm text-[#171717] focus:border-[#4B3828] focus:outline-none"
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 border border-[#4B3828] bg-[#F5F2EC] p-3.5 text-xs text-[#4B3828]"
                >
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#4B3828] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FFFFFF] hover:bg-[#806448] disabled:opacity-60 transition-colors cursor-pointer"
              >
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{loading ? "Signing In..." : "Sign In"}</span>
              </button>
            </form>
          )}
        </div>

        <div className="text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-[#68645E] hover:text-[#171717]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Public Website</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
