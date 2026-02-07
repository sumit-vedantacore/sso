// src/app/api/auth/callback/route.js
import { NextResponse } from "next/server";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");

  // 1️⃣ Safety check
  if (!code) {
    return NextResponse.json(
      { error: "Authorization code missing" },
      { status: 400 }
    );
  }

  // 2️⃣ Exchange code for tokens (SERVER → AUTH0)
  const tokenResponse = await fetch(
    `https://${process.env.AUTH0_DOMAIN}/oauth/token`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        grant_type: "authorization_code",
        client_id: process.env.AUTH0_CLIENT_ID,
        client_secret: process.env.AUTH0_CLIENT_SECRET,
        code,
        redirect_uri: process.env.AUTH0_CALLBACK_URL,
      }),
    }
  );

  if (!tokenResponse.ok) {
    return NextResponse.json(
      { error: "Token exchange failed" },
      { status: 500 }
    );
  }

  const tokens = await tokenResponse.json();

  // 3️⃣ Create app session (cookie)
  const response = NextResponse.redirect(new URL("/dashboard", request.url));

  response.cookies.set("access_token", tokens.access_token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60,
    path: "/",
  });

  const idToken = tokens.id_token;

  // Decode JWT payload (NO verification yet)
  const payload = JSON.parse(
    Buffer.from(idToken.split(".")[1], "base64").toString()
  );

  const user = {
    email: payload.email,
    name: payload.name,
  };

  response.cookies.set("user", JSON.stringify(user), {
  httpOnly: true,
  sameSite: "lax",
  maxAge: 60,
  path: "/",
});


  return response;
}
