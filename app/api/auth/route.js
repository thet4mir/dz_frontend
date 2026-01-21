import { NextResponse } from "next/server";
import cookie from "cookie";

export async function POST(req) {
  const body = await req.json();

  // Call your backend API to get JWT
  const response = await fetch("http://127.0.0.1:8000/user/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  console.log(response)
  const data = await response.json();

  if (!response.ok) {
    return NextResponse.json({ error: data.error || "Login failed" }, { status: response.status });
  }

  const token = data.access_token;

  // Create HttpOnly cookie (valid for 30 minutes)
  const serialized = cookie.serialize("token", token, {
    httpOnly: true,
    secure: false,
    sameSite: "strict",
    maxAge: 60 * 30, // 30 minutes
    path: "/",
  });

  const res = NextResponse.json({ message: "Token saved successfully" });
  res.headers.append("Set-Cookie", serialized);

  return res;
}