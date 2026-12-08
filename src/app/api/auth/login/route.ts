import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import {
  SESSION_COOKIE,
  createSessionToken,
  sessionCookieOptions,
  verifyPassword,
  type SessionUser,
} from "@/lib/auth";

export const dynamic = "force-dynamic";

function clean(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, max);
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const b = (body ?? {}) as Record<string, unknown>;
  const email = clean(b.email, 80).toLowerCase();
  const password = typeof b.password === "string" ? b.password : "";

  if (!email || !password) {
    return NextResponse.json(
      { error: "Email and password are both needed." },
      { status: 400 }
    );
  }

  try {
    const user = await db.user.findUnique({ where: { email } });
    if (!user?.passwordHash || !verifyPassword(password, user.passwordHash)) {
      return NextResponse.json(
        { error: "Email or password doesn't match our records." },
        { status: 401 }
      );
    }

    const session: SessionUser = {
      uid: user.id,
      name: user.name ?? email.split("@")[0],
      email: user.email,
      role: user.role === "ADMIN" ? "ADMIN" : "USER",
    };
    const token = createSessionToken(session);

    const res = NextResponse.json({
      user: { id: session.uid, name: session.name, email: session.email, role: session.role },
    });
    res.cookies.set(SESSION_COOKIE, token, sessionCookieOptions());
    return res;
  } catch {
    return NextResponse.json(
      { error: "Sign-in hiccup — try again in a moment." },
      { status: 500 }
    );
  }
}
