export { auth as middleware } from "@/features/auth/config";

/**
 * Protect all /admin routes except the login page itself.
 * The login page is excluded so unauthenticated users can reach it,
 * but the page's own logic will redirect authenticated users away.
 */
export const config = {
  matcher: ["/admin/:path*"],
};
