import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verifySessionToken, findUserById, sanitizeUser } from "@/lib/auth";

export async function GET(request: Request) {
  try {
    const cookieStore = cookies();
    const tokenCookie = cookieStore.get("auth_token")?.value;
    const authHeader = request.headers.get("authorization")?.replace("Bearer ", "");
    const token = tokenCookie || authHeader;

    if (!token) {
      return NextResponse.json({ success: true, user: null });
    }

    const payload = verifySessionToken(token);
    if (!payload) {
      return NextResponse.json({ success: true, user: null });
    }

    const storedUser = await findUserById(payload.userId);
    if (!storedUser) {
      return NextResponse.json({ success: true, user: null });
    }

    return NextResponse.json({
      success: true,
      user: sanitizeUser(storedUser),
    });
  } catch (error) {
    return NextResponse.json({ success: false, user: null });
  }
}

