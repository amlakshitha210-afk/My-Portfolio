import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const user = await getSessionUser();
    return NextResponse.json({
      user: user ? { id: user.uid, name: user.name, email: user.email, role: user.role } : null,
    });
  } catch {
    return NextResponse.json({ user: null });
  }
}
