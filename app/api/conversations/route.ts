import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import {
  createConversationForUser,
  getOrCreateConversationForUser,
  listAllConversationsForAdmin,
  listConversationsForUser,
} from "@/lib/db";

export async function GET(request: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const search = searchParams.get("q") ?? undefined;

  if (user.role === "ADMIN") {
    const conversations = await listAllConversationsForAdmin(search);
    return NextResponse.json({ conversations });
  }

  let conversations = await listConversationsForUser(user.id);
  if (conversations.length === 0) {
    const created = await getOrCreateConversationForUser(user.id);
    conversations = [created];
  }
  return NextResponse.json({ conversations: [conversations[0]] });
}

export async function POST(request: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }
  if (user.role !== "ADMIN") {
    return NextResponse.json(
      {
        error:
          "Vous disposez d'une conversation unique dédiée avec l'administration.",
      },
      { status: 403 }
    );
  }

  try {
    const body = await request.json();
    const subject = typeof body.subject === "string" ? body.subject.trim() : "";
    const targetUserId =
      typeof body.userId === "string" ? body.userId : user.id;

    const conversation = await createConversationForUser(
      targetUserId,
      subject || "Nouvel échange d'accompagnement"
    );
    return NextResponse.json({ conversation }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Impossible de créer la conversation." },
      { status: 500 }
    );
  }
}
