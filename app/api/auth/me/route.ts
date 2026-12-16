import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { getUnreadCountsForUser } from "@/lib/db";

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ user: null }, { status: 401 });
  }
  const counts = await getUnreadCountsForUser(user.id, user.role);
  return NextResponse.json({ user, ...counts });
}
