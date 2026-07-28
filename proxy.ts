import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  const adminSession = request.cookies.get(
    "admin_session"
  )?.value;


  // Pages accessibles sans connexion
  const publicAdminPages = [
    "/admin/login",
    "/admin/register",
    "/admin/setup",
  ];


  // Protéger les autres pages Admin
  if (
    pathname.startsWith("/admin") &&
    !publicAdminPages.includes(pathname)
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