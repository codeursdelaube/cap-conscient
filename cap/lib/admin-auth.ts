import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { connection } from "next/server";

const cookieName = "cap-publish-session";
const maxAge = 60 * 60 * 24 * 7;

function sign(value: string) {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret || Buffer.byteLength(secret, "utf8") < 32) {
    throw new Error("ADMIN_SESSION_SECRET doit contenir au moins 32 octets aléatoires.");
  }
  return createHmac("sha256", secret).update(value).digest("hex");
}

export function isValidAdminSession(value: string | undefined) {
  if (!value) return false;
  const [expiresAt, suppliedSignature] = value.split(".");
  if (!expiresAt || !suppliedSignature || Number(expiresAt) < Date.now()) return false;
  const expected = Buffer.from(sign(expiresAt), "hex");
  const supplied = Buffer.from(suppliedSignature, "hex");
  return supplied.length === expected.length && timingSafeEqual(supplied, expected);
}

export async function isAdmin() {
  await connection();
  const store = await cookies();
  return isValidAdminSession(store.get(cookieName)?.value);
}

export async function createAdminSession() {
  const expiresAt = String(Date.now() + maxAge * 1000);
  const store = await cookies();
  store.set(cookieName, `${expiresAt}.${sign(expiresAt)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/publish",
    maxAge,
  });
}

export async function clearAdminSession() {
  const store = await cookies();
  store.delete(cookieName);
}

export function passwordsMatch(candidate: string, expected: string) {
  const left = createHash("sha256").update(candidate).digest();
  const right = createHash("sha256").update(expected).digest();
  return timingSafeEqual(left, right);
}
