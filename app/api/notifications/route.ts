import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { listNotificationsForUser, markNotificationsRead } from "@/lib/db";

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  const notifications = await listNotificationsForUser(user.id);
  return NextResponse.json({ notifications });
}

export async function PATCH(request: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  try {
    const body = await request.json().catch(() => ({}));
    const notificationId =
      typeof body.notificationId === "string" ? body.notificationId : undefined;
    await markNotificationsRead(user.id, notificationId);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Impossible de mettre à jour les notifications." },
      { status: 500 }
    );
  }
}
