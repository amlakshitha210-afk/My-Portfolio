import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

/* ————— DELETE /api/reviews/:id — admin-only moderation ————— */

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json(
      { error: "Only the studio admin can remove notes from the wall." },
      { status: user ? 403 : 401 }
    );
  }

  const { id } = await params;
  if (!id) {
    return NextResponse.json({ error: "Missing review id." }, { status: 400 });
  }

  try {
    const existing = await db.review.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: "That note is already gone." }, { status: 404 });
    }
    await db.review.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Could not remove the note — try again in a moment." },
      { status: 500 }
    );
  }
}
