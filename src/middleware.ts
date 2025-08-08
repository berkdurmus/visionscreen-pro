import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(request: NextRequest) {
  const token = await getToken({ req: request });
  const isAuth = !!token;
  const isAuthPage =
    request.nextUrl.pathname.startsWith("/login") ||
    request.nextUrl.pathname.startsWith("/register") ||
    request.nextUrl.pathname.startsWith("/forgot-password");

  if (isAuthPage) {
    if (isAuth) {
      // Redirect to appropriate dashboard based on role
      if (token.role === "CLINIC_STAFF") {
        return NextResponse.redirect(new URL("/clinic/dashboard", request.url));
      }
      return NextResponse.redirect(new URL("/patient/dashboard", request.url));
    }
    return null;
  }

  if (!isAuth) {
    let from = request.nextUrl.pathname;
    if (request.nextUrl.search) {
      from += request.nextUrl.search;
    }

    return NextResponse.redirect(
      new URL(`/login?from=${encodeURIComponent(from)}`, request.url)
    );
  }

  // Role-based access control
  if (
    request.nextUrl.pathname.startsWith("/patient") &&
    token.role !== "PATIENT"
  ) {
    return NextResponse.redirect(new URL("/clinic/dashboard", request.url));
  }

  if (
    request.nextUrl.pathname.startsWith("/clinic") &&
    token.role !== "CLINIC_STAFF"
  ) {
    return NextResponse.redirect(new URL("/patient/dashboard", request.url));
  }
}

export const config = {
  matcher: [
    "/patient/:path*",
    "/clinic/:path*",
    "/login",
    "/register",
    "/forgot-password",
  ],
};
