// app/api/check-auth/route.ts
import { NextResponse } from "next/server";

export async function GET(req) {
  const cookie = req.headers.get("cookie");
  const token = cookie
    ?.split(";")
    ?.find((c) => c.trim().startsWith("token="))
    ?.split("=")[1];

  if (!token) {
    return NextResponse.json({ authenticated: false });
  } 
  return NextResponse.json({ authenticated: true });
}
