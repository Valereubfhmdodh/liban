import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { updateSupabaseSession } from "./lib/supabase/middleware";

function redirectWithCookies(
  request: NextRequest,
  response: NextResponse,
  pathname: string
) {
  const target = new URL(pathname, request.url);
  if (pathname === "/connexion") {
    target.searchParams.set("redirect", request.nextUrl.pathname);
  }
  const redirectResponse = NextResponse.redirect(target);
  for (const cookie of response.cookies.getAll()) {
    redirectResponse.cookies.set(cookie);
  }
  return redirectResponse;
}

export async function proxy(request: NextRequest) {
  const { response, supabase } = await updateSupabaseSession(request);
  const { pathname } = request.nextUrl;
  const isDashboard = pathname.startsWith("/dashboard");
  const isAdminPage = pathname.startsWith("/admin");

  if (!isDashboard && !isAdminPage) return response;

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return redirectWithCookies(request, response, "/connexion");

  if (isAdminPage) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("role, status")
      .eq("id", user.id)
      .maybeSingle();
    if (profile?.role !== "ADMIN" || profile.status !== "ACTIVE") {
      return redirectWithCookies(request, response, "/dashboard");
    }
  }

  return response;
}

export const config = {
  matcher: ["/dashboard/:path*", "/admin/:path*"],
};
