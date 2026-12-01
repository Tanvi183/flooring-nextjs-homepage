import crypto from "crypto";
import fs from "fs/promises";
import path from "path";
import { StoredUser, User } from "@/types/auth";

const USERS_FILE_PATH = path.join(process.cwd(), "data", "users.json");

export function hashPassword(password: string, salt: string): string {
  return crypto.pbkdf2Sync(password, salt, 1000, 64, "sha512").toString("hex");
}

export function generateSalt(): string {
  return crypto.randomBytes(16).toString("hex");
}

export function verifyPassword(password: string, hash: string, salt: string): boolean {
  const computed = hashPassword(password, salt);
  return computed === hash;
}

// Default Seed Users (Admin & Customer)
function getInitialSeedUsers(): StoredUser[] {
  const adminSalt = generateSalt();
  const customerSalt = generateSalt();

  return [
    {
      id: "usr-admin-1",
      name: "Studio Administrator",
      email: "admin@formfloor.com",
      role: "admin",
      phone: "01815-407521",
      address: "FormFloor HQ, Dhaka, Bangladesh",
      createdAt: new Date().toISOString(),
      salt: adminSalt,
      passwordHash: hashPassword("admin123", adminSalt),
    },
    {
      id: "usr-cust-1",
      name: "Tanvir Ahmed",
      email: "customer@example.com",
      role: "user",
      phone: "01712-345678",
      address: "House 14, Road 7, Banani, Dhaka",
      createdAt: new Date().toISOString(),
      salt: customerSalt,
      passwordHash: hashPassword("customer123", customerSalt),
    },
  ];
}

export async function getAllStoredUsers(): Promise<StoredUser[]> {
  try {
    const raw = await fs.readFile(USERS_FILE_PATH, "utf-8");
    return JSON.parse(raw) as StoredUser[];
  } catch (error) {
    const seed = getInitialSeedUsers();
    await saveStoredUsers(seed);
    return seed;
  }
}

export async function saveStoredUsers(users: StoredUser[]): Promise<void> {
  const dir = path.dirname(USERS_FILE_PATH);
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(USERS_FILE_PATH, JSON.stringify(users, null, 2), "utf-8");
}

export async function findUserByEmail(email: string): Promise<StoredUser | null> {
  const users = await getAllStoredUsers();
  const normalized = email.trim().toLowerCase();
  return users.find((u) => u.email.toLowerCase() === normalized) || null;
}

export async function findUserById(id: string): Promise<StoredUser | null> {
  const users = await getAllStoredUsers();
  return users.find((u) => u.id === id) || null;
}

export function sanitizeUser(user: StoredUser): User {
  const { passwordHash, salt, ...sanitized } = user;
  return sanitized;
}

// Lightweight signed session token generator using HMAC-SHA256
const SECRET_KEY = process.env.AUTH_SECRET || "formfloor-flooring-secret-2026-secure-key";

export function createSessionToken(user: User): string {
  const payload = {
    userId: user.id,
    email: user.email,
    role: user.role,
    expiresAt: Date.now() + 1000 * 60 * 60 * 24 * 7, // 7 days
  };
  const str = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = crypto.createHmac("sha256", SECRET_KEY).update(str).digest("base64url");
  return `${str}.${signature}`;
}

export function verifySessionToken(token: string): { userId: string; email: string; role: string } | null {
  try {
    const [payloadB64, signature] = token.split(".");
    if (!payloadB64 || !signature) return null;

    const expectedSig = crypto.createHmac("sha256", SECRET_KEY).update(payloadB64).digest("base64url");
    if (signature !== expectedSig) return null;

    const payload = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf-8"));
    if (payload.expiresAt < Date.now()) return null;

    return payload;
  } catch {
    return null;
  }
}

