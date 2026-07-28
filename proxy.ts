import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  const adminSession = request.cookies.get(
    "admin_session"
  )?.value;

  // Protéger toutes les pages Admin
  // sauf la page de connexion
  if (
    pathname.startsWith("/admin") &&
    pathname !== "/admin/login"
  ) {
    if (!adminSession) {
      return NextResponse.redirect(
        new URL(
          "/admin/login",
          request.url
        )
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin/:path*",
  ],
};