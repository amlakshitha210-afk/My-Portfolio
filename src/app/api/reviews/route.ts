import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

/* ————— Tiny in-memory rate limiter — 3 posts per 10 minutes per IP ————— */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 3;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

/* ————— Helpers ————— */

/** Strips control characters, trims and clamps length. */
function clean(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, max);
}

/* ————— GET /api/reviews — featured first, then newest ————— */

export async function GET() {
  try {
    const reviews = await db.review.findMany({
      orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
      take: 24,
    });
    return NextResponse.json({ reviews });
  } catch {
    return NextResponse.json({ reviews: [] });
  }
}

/* ————— POST /api/reviews — signed-in members rate the work ————— */

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json(
      { error: "Sign in first — then your note joins the wall." },
      { status: 401 }
    );
  }

  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    user.uid;

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Easy there — three notes per ten minutes is the pace." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const b = (body ?? {}) as Record<string, unknown>;
  const text = clean(b.text, 300);
  const rating = Number(b.rating);

  if (!Number.isFinite(rating) || rating < 1 || rating > 5) {
    return NextResponse.json(
      { error: "Pick a rating between 1 and 5 stars." },
      { status: 400 }
    );
  }
  if (text.length < 4) {
    return NextResponse.json(
      { error: "A few more words would make this note shine." },
      { status: 400 }
    );
  }

  try {
    const review = await db.review.create({
      data: {
        name: user.name,
        role: user.role === "ADMIN" ? "Design Prose Studio" : null,
        text,
        rating: Math.round(rating * 10) / 10,
      },
    });
    return NextResponse.json({ review }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Could not save your note — try again in a moment." },
      { status: 500 }
    );
  }
}
