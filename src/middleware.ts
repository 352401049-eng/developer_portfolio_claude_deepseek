import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Admin route protection middleware.
 *
 * Checks for the NextAuth session token cookie.
 * If not present, redirects to the login page.
 * The /admin/login path itself is always allowed.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow access to the login page
  if (pathname === "/admin/login") {
    return NextResponse.next();
  }

  // Check for NextAuth session token (JWT stored in cookie)
  const sessionToken =
    request.cookies.get("authjs.session-token")?.value ||
    request.cookies.get("__Secure-authjs.session-token")?.value;

  if (!sessionToken) {
    const loginUrl = new URL("/admin/login", request.url);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
