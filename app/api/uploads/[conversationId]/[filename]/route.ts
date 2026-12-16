import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { getConversationById } from "@/lib/db";
import { createClient } from "@/lib/supabase/server";

export async function GET(
  _request: Request,
  context: { params: Promise<{ conversationId: string; filename: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  const { conversationId, filename } = await context.params;
  const safeConv = conversationId.replace(/[^a-zA-Z0-9-]/g, "");
  const safeFile = filename.replace(/[^a-zA-Z0-9.-]/g, "");

  const conversation = await getConversationById(safeConv, user.role);
  if (!conversation) {
    return NextResponse.json({ error: "Ressource introuvable." }, { status: 404 });
  }
  if (user.role !== "ADMIN" && conversation.userId !== user.id) {
    return NextResponse.json({ error: "Accès interdit." }, { status: 403 });
  }

  const supabase = await createClient();
  const { data, error } = await supabase.storage
    .from("conversation-files")
    .download(`${safeConv}/${safeFile}`);
  if (error || !data) {
    return NextResponse.json({ error: "Fichier introuvable." }, { status: 404 });
  }

  return new NextResponse(data, {
    status: 200,
    headers: {
      "Content-Type": data.type || "application/octet-stream",
      "Cache-Control": "private, max-age=86400",
    },
  });
}
