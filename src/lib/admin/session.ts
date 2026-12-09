import { createHash, createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

const cookieName = "mr_admin";
const week = 60 * 60 * 24 * 7;

export function adminEmail() {
  return process.env.ADMIN_EMAIL?.trim().toLowerCase() || "";
}

export function adminConfigured() {
  return Boolean(adminEmail() && process.env.ADMIN_PASSWORD);
}

function secret() {
  return process.env.ADMIN_PASSWORD || "";
}

function same(left: string, right: string) {
  const a = createHash("sha256").update(left).digest();
  const b = createHash("sha256").update(right).digest();
  return timingSafeEqual(a, b);
}

function sign(body: string) {
  return createHmac("sha256", secret()).update(body).digest("base64url");
}

export async function readSession(): Promise<{ email: string } | null> {
  if (!adminConfigured()) return null;
  const jar = await cookies();
  const token = jar.get(cookieName)?.value;
  if (!token) return null;
  const dot = token.lastIndexOf(".");
  if (dot < 1) return null;
  const body = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  const expected = sign(body);
  if (sig.length !== expected.length || !timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  try {
    const payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as { email?: string; exp?: number };
    if (!payload.email || !payload.exp || payload.exp < Date.now()) return null;
    if (!same(payload.email, adminEmail())) return null;
    return { email: payload.email };
  } catch {
    return null;
  }
}

export async function writeSession(email: string) {
  const body = Buffer.from(JSON.stringify({ email, exp: Date.now() + week * 1000 })).toString("base64url");
  const jar = await cookies();
  jar.set(cookieName, `${body}.${sign(body)}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: week,
  });
}

export async function clearSession() {
  const jar = await cookies();
  jar.delete(cookieName);
}

export function passwordMatches(email: string, password: string) {
  if (!adminConfigured()) return false;
  return same(email.trim().toLowerCase(), adminEmail()) && same(password, process.env.ADMIN_PASSWORD || "");
}
