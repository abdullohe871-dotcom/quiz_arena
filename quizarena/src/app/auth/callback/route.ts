import { NextResponse } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";

const DEFAULT_DASHBOARD = "/teacher";

function sanitizeNextPath(raw: string | null): string {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//")) {
    return DEFAULT_DASHBOARD;
  }
  if (raw.startsWith("/onboarding")) {
    return DEFAULT_DASHBOARD;
  }
  return raw;
}

function getBaseUrl(request: Request): string {
  const url = new URL(request.url);
  const forwardedHost = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
  const forwardedProto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim() ?? "https";
  if (forwardedHost) {
    return `${forwardedProto}://${forwardedHost}`;
  }
  return url.origin;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const baseUrl = getBaseUrl(request);
  const code = searchParams.get("code");
  const tokenHash = searchParams.get("token_hash");
  const type = searchParams.get("type") as EmailOtpType | null;
  const next = sanitizeNextPath(searchParams.get("next"));

  const supabase = await createClient();

  // 1. OAuth (Google) yoki PKCE email confirmation
  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return NextResponse.redirect(`${baseUrl}${next}`);
    }
    return NextResponse.redirect(
      `${baseUrl}/auth/login?error=callback_failed&message=${encodeURIComponent(error.message)}`
    );
  }

  // 2. Email OTP / confirmation link (token_hash + type)
  if (tokenHash && type) {
    const { error } = await supabase.auth.verifyOtp({
      type,
      token_hash: tokenHash,
    });
    if (!error) {
      return NextResponse.redirect(`${baseUrl}${next}`);
    }
    return NextResponse.redirect(
      `${baseUrl}/auth/login?error=verify_failed&message=${encodeURIComponent(error.message)}`
    );
  }

  return NextResponse.redirect(`${baseUrl}/auth/login?error=oauth_callback_failed`);
}