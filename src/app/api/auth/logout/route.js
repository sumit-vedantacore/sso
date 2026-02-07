// src/app/api/auth/logout/route.js
import { NextResponse } from "next/server";

export async function GET(request) {
  const response = NextResponse.redirect(
    `https://${process.env.AUTH0_DOMAIN}/v2/logout?` +
      `client_id=${process.env.AUTH0_CLIENT_ID}` +
      `&returnTo=${encodeURIComponent("http://localhost:3000")}`
  );

  // Clear app session cookie
  response.cookies.set("access_token", "", {
    httpOnly: true,
    expires: new Date(0),
    path: "/",
  });

  return response;
}
