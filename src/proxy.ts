import { NextResponse, type NextRequest } from "next/server";
import { accessCookie, signedInCookie } from "@/features/auth/cookie-names";

/**
 * Sends anyone who is signed out to the sign-in page before any of the admin panel is
 * shown. This is only for speed and looks: it doesn't check the cookies. What protects the
 * data is getAdminDb and AdminGate, which ask the database.
 */
export function proxy(request: NextRequest) {
  const { cookies, nextUrl } = request;
  if (nextUrl.pathname === "/admin/login") return;
  if (cookies.has(accessCookie) || cookies.has(signedInCookie)) return;

  const login = new URL("/admin/login", request.url);
  if (nextUrl.pathname !== "/admin") login.searchParams.set("next", nextUrl.pathname);
  return NextResponse.redirect(login);
}

export const config = { matcher: ["/admin", "/admin/:path*"] };
