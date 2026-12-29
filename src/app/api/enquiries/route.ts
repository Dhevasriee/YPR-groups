import { NextResponse } from "next/server";
import { enquirySchema } from "@/lib/validation";
import { createPublicSupabaseClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

// Simple in-memory rate limiter per IP (protects against burst spam on serverless instances)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 6;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_LIMIT_MAX) {
    return true;
  }
  entry.count += 1;
  return false;
}

export async function POST(request: Request) {
  try {
    const forwarded = request.headers.get("x-forwarded-for");
    const ip = forwarded ? forwarded.split(",")[0].trim() : "local";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many submissions. Please wait a minute before trying again." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = enquirySchema.safeParse(body);

    if (!parsed.success) {
      const firstError = parsed.error.issues[0]?.message || "Invalid submission data.";
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    // Silent honeypot success to deter bots
    if (parsed.data.company_website && parsed.data.company_website.length > 0) {
      return NextResponse.json({ success: true }, { status: 200 });
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        {
          error:
            "Enquiry storage is not yet connected to Supabase. Please configure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY, or contact us directly via WhatsApp or phone.",
        },
        { status: 503 }
      );
    }

    const supabase = createPublicSupabaseClient();
    if (!supabase) {
      return NextResponse.json(
        { error: "Unable to initialize enquiry service." },
        { status: 503 }
      );
    }

    let serviceId: string | null = null;
    if (parsed.data.interested_service) {
      const { data: svc } = await supabase
        .from("services")
        .select("id")
        .or(`slug.eq.${parsed.data.interested_service},title.eq.${parsed.data.interested_service}`)
        .limit(1)
        .maybeSingle();
      serviceId = svc?.id || null;
    }

    const { error } = await supabase.from("enquiries").insert({
      enquiry_type: parsed.data.enquiry_type,
      customer_name: parsed.data.customer_name,
      phone: parsed.data.phone,
      email: parsed.data.email,
      service_id: serviceId,
      interested_service: parsed.data.interested_service,
      location: parsed.data.location,
      project_description: parsed.data.project_description,
      additional_requirements: parsed.data.additional_requirements,
      estimated_budget: parsed.data.estimated_budget,
      preferred_timeline: parsed.data.preferred_timeline,
      source_page: parsed.data.source_page,
      status: "new",
    });

    if (error) {
      return NextResponse.json(
        { error: "Could not save your enquiry at this moment. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Thank you. Your enquiry has been received by YPR GROUPS.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
