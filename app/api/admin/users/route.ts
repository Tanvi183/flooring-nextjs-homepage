import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  verifySessionToken,
  findUserById,
  getAllStoredUsers,
  saveStoredUsers,
  sanitizeUser,
} from "@/lib/auth";

// Check if request is from an admin
async function requireAdmin(request: Request) {
  const cookieStore = cookies();
  const token = cookieStore.get("auth_token")?.value || request.headers.get("authorization")?.replace("Bearer ", "");
  if (!token) return null;
  const payload = verifySessionToken(token);
  if (!payload || payload.role !== "admin") return null;
  const user = await findUserById(payload.userId);
  if (!user || user.role !== "admin") return null;
  return user;
}

export async function GET(request: Request) {
  const admin = await requireAdmin(request);
  if (!admin) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 403 });
  }

  const all = await getAllStoredUsers();
  return NextResponse.json({
    success: true,
    users: all.map(sanitizeUser),
  });
}

export async function POST(request: Request) {
  const admin = await requireAdmin(request);
  if (!admin) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 403 });
  }

  try {
    const { userId, newRole } = await request.json();
    if (!userId || !newRole) {
      return NextResponse.json({ success: false, error: "Missing fields" }, { status: 400 });
    }

    const all = await getAllStoredUsers();
    const target = all.find((u) => u.id === userId);
    if (!target) {
      return NextResponse.json({ success: false, error: "User not found" }, { status: 404 });
    }

    target.role = newRole;
    await saveStoredUsers(all);

    return NextResponse.json({
      success: true,
      users: all.map(sanitizeUser),
    });
  } catch {
    return NextResponse.json({ success: false, error: "Failed to update user" }, { status: 500 });
  }
}

