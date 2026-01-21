// app/api/refresh-cookie/route.js

import { NextResponse } from "next/server";
import cookie from "cookie";

export async function POST(req) {
  // Get existing token from request cookies
  const cookies = cookie.parse(req.headers.get("cookie") || "");
  const token = cookies.token;

  if (!token) {
    return NextResponse.json({ error: "No active session" }, { status: 401 });
  }

  // Simply refresh the cookie with new maxAge
  const serialized = cookie.serialize("token", token, {
    httpOnly: true,
    secure: false,
    sameSite: "strict",
    maxAge: 60 * 30, // Reset to 30 minutes
    path: "/",
  });

  const res = NextResponse.json({ message: "Cookie refreshed" });
  res.headers.append("Set-Cookie", serialized);

  return res;
}