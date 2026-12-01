import { NextResponse } from "next/server";
import {
  findUserByEmail,
  generateSalt,
  hashPassword,
  getAllStoredUsers,
  saveStoredUsers,
  sanitizeUser,
  createSessionToken,
} from "@/lib/auth";
import { StoredUser, UserRole } from "@/types/auth";

export async function POST(request: Request) {
  try {
    const { name, email, password, phone, role } = await request.json();

    if (!name || !email || !password) {
      return NextResponse.json(
        { success: false, error: "Name, email, and password are required" },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { success: false, error: "Password must be at least 6 characters" },
        { status: 400 }
      );
    }

    const existing = await findUserByEmail(email);
    if (existing) {
      return NextResponse.json(
        { success: false, error: "An account with this email already exists" },
        { status: 409 }
      );
    }

    const users = await getAllStoredUsers();
    const salt = generateSalt();
    const passwordHash = hashPassword(password, salt);

    // Default to 'user' role unless specifically requested by admin or signup role
    const assignedRole: UserRole = role === "admin" ? "admin" : "user";

    const newUser: StoredUser = {
      id: `usr-${Date.now()}`,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      role: assignedRole,
      phone: phone?.trim() || "",
      address: "",
      createdAt: new Date().toISOString(),
      salt,
      passwordHash,
    };

    users.push(newUser);
    await saveStoredUsers(users);

    const user = sanitizeUser(newUser);
    const token = createSessionToken(user);

    const response = NextResponse.json({
      success: true,
      user,
      token,
    });

    response.cookies.set("auth_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    return response;
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Internal server error during registration" },
      { status: 500 }
    );
  }
}

