import { createHmac, pbkdf2Sync, randomBytes, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

/* ————— Session & password plumbing — zero extra dependencies ————— */

const SECRET =
  process.env.AUTH_SECRET ?? "dps-ember-studio-dev-secret-2026-change-me";

export const SESSION_COOKIE = "dps_session";
const SESSION_DAYS = 30;

export type SessionUser = {
  uid: string;
  name: string;
  email: string;
  role: "USER" | "ADMIN";
};

type SessionPayload = SessionUser & { exp: number };

/* ————— Passwords: pbkdf2 with a per-user salt ————— */

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = pbkdf2Sync(password, salt, 90_000, 32, "sha256").toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, hash] = stored.split(":");
  if (!salt || !hash) return false;
  const candidate = pbkdf2Sync(password, salt, 90_000, 32, "sha256");
  const expected = Buffer.from(hash, "hex");
  return candidate.length === expected.length && timingSafeEqual(candidate, expected);
}

/* ————— Session token: payload + HMAC signature ————— */

function b64url(input: Buffer | string): string {
  return Buffer.from(input).toString("base64url");
}

function sign(data: string): string {
  return createHmac("sha256", SECRET).update(data).digest("base64url");
}

export function createSessionToken(user: SessionUser): string {
  const payload: SessionPayload = {
    ...user,
    exp: Date.now() + SESSION_DAYS * 86_400_000,
  };
  const body = b64url(JSON.stringify(payload));
  return `${body}.${sign(body)}`;
}

export function readSessionToken(token: string | undefined): SessionUser | null {
  if (!token) return null;
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;
  const expected = sign(body);
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;

  try {
    const payload = JSON.parse(
      Buffer.from(body, "base64url").toString("utf8")
    ) as SessionPayload;
    if (!payload?.uid || payload.exp < Date.now()) return null;
    return {
      uid: payload.uid,
      name: payload.name,
      email: payload.email,
      role: payload.role === "ADMIN" ? "ADMIN" : "USER",
    };
  } catch {
    return null;
  }
}

/* ————— Cookie helpers ————— */

export function sessionCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: false, // sandbox previews run over http
    path: "/",
    maxAge: SESSION_DAYS * 86_400,
  };
}

/** Current signer from the request cookie, or null for visitors. */
export async function getSessionUser(): Promise<SessionUser | null> {
  const jar = await cookies();
  return readSessionToken(jar.get(SESSION_COOKIE)?.value);
}
