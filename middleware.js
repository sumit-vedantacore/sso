import { NextResponse } from "next/server";

export function middleware(request) {
  console.log("MIDDLEWARE HIT:");
  const token = request.cookies.get("access_token");

  // IMPORTANT: check token.value, not token itself
  if (!token || !token.value) {
    return NextResponse.redirect(
      new URL("/api/auth/login", request.url)
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};


