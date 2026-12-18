import crypto from "node:crypto";
import { cookies } from "next/headers";
import { timingSafeEqualString } from "./security";

export const ADMIN_COOKIE_NAME = "anurag_author_admin_session";

function getSecret(): string | null {
  const secret = process.env.SESSION_SECRET?.trim();
  return secret ? secret : null;
}

export function getExpectedAdminPassword(): string | null {
  const password = process.env.ADMIN_PASSWORD?.trim();
  return password ? password : null;
}

export function verifyAdminPassword(candidate: string): {
  ok: boolean;
  configured: boolean;
} {
  const expected = getExpectedAdminPassword();
  const secret = getSecret();
  if (!expected || !secret) {
    return { ok: false, configured: false };
  }
  const normalized = candidate.trim();
  if (!normalized) {
    return { ok: false, configured: true };
  }
  return {
    ok:
      timingSafeEqualString(candidate, expected) ||
      timingSafeEqualString(normalized, expected),
    configured: true,
  };
}

export function createSessionToken(): string {
  const secret = getSecret();
  if (!secret) {
    throw new Error("SESSION_SECRET environment variable is not configured.");
  }
  const payload = JSON.stringify({
    role: "author_admin",
    iat: Date.now(),
    exp: Date.now() + 1000 * 60 * 60 * 24 * 7, // 7 days
  });
  const encoded = Buffer.from(payload).toString("base64url");
  const sig = crypto
    .createHmac("sha256", secret)
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token: string | undefined): boolean {
  const secret = getSecret();
  if (!secret || !token || !token.includes(".")) return false;
  const [encoded, sig] = token.split(".");
  if (!encoded || !sig) return false;
  const expectedSig = crypto
    .createHmac("sha256", secret)
    .update(encoded)
    .digest("base64url");
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length) return false;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return false;

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as { role?: string; exp?: number };
    return (
      parsed.role === "author_admin" &&
      typeof parsed.exp === "number" &&
      parsed.exp > Date.now()
    );
  } catch {
    return false;
  }
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const store = await cookies();
  const token = store.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}
