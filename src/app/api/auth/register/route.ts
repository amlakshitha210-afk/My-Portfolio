import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import {
  SESSION_COOKIE,
  createSessionToken,
  hashPassword,
  sessionCookieOptions,
} from "@/lib/auth";

export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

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
  const name = clean(b.name, 40);
  const email = clean(b.email, 80).toLowerCase();
  const password = typeof b.password === "string" ? b.password : "";

  if (name.length < 2) {
    return NextResponse.json(
      { error: "Your name needs at least two letters." },
      { status: 400 }
    );
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "That email doesn't look right — check it once more." },
      { status: 400 }
    );
  }
  if (password.length < 8) {
    return NextResponse.json(
      { error: "Pick a password of at least 8 characters." },
      { status: 400 }
    );
  }

  try {
    const existing = await db.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { error: "That email already has an account — sign in instead." },
        { status: 409 }
      );
    }

    const user = await db.user.create({
      data: { name, email, passwordHash: hashPassword(password), role: "USER" },
    });

    const token = createSessionToken({
      uid: user.id,
      name: user.name ?? name,
      email: user.email,
      role: "USER",
    });
    const res = NextResponse.json(
      { user: { id: user.id, name: user.name, email: user.email, role: "USER" } },
      { status: 201 }
    );
    res.cookies.set(SESSION_COOKIE, token, sessionCookieOptions());
    return res;
  } catch {
    return NextResponse.json(
      { error: "Could not create the account — try again in a moment." },
      { status: 500 }
    );
  }
}
