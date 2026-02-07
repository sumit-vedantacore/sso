// src/app/api/auth/login/route.js
import { NextResponse } from "next/server";

export async function GET() {
    const domain = process.env.AUTH0_DOMAIN;
    const clientId = process.env.AUTH0_CLIENT_ID;
    const redirectUri = process.env.AUTH0_CALLBACK_URL;
    

    const authUrl = 
    `https://${domain}/authorize` +
    `?response_type=code` +
    `&client_id=${clientId}` +
    `&redirect_uri=${encodeURIComponent(redirectUri)}` +
    `&scope=openid profile email`;

    return NextResponse.redirect(authUrl);
}