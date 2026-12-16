import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import {
  createMessage,
  getConversationById,
  listMessages,
  markConversationRead,
} from "@/lib/db";
import { validateUploadFile } from "@/lib/security";
import { createClient } from "@/lib/supabase/server";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  const { id } = await context.params;
  const conversation = await getConversationById(id, user.role);
  if (!conversation) {
    return NextResponse.json({ error: "Conversation introuvable." }, { status: 404 });
  }

  if (user.role !== "ADMIN" && conversation.userId !== user.id) {
    return NextResponse.json({ error: "Accès interdit." }, { status: 403 });
  }

  await markConversationRead(id, user.role);

  const messages = await listMessages(id);
  return NextResponse.json({ conversation, messages });
}

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  const { id } = await context.params;
  const conversation = await getConversationById(id, user.role);
  if (!conversation) {
    return NextResponse.json({ error: "Conversation introuvable." }, { status: 404 });
  }

  if (user.role !== "ADMIN" && conversation.userId !== user.id) {
    return NextResponse.json({ error: "Accès interdit." }, { status: 403 });
  }

  try {
    const contentType = request.headers.get("content-type") ?? "";
    let createdMessage;

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      const rawType = String(formData.get("type") ?? "").toUpperCase();
      const caption = formData.get("content");
      const textContent = typeof caption === "string" && caption.trim() ? caption.trim() : null;
      const file = formData.get("file");

      if (rawType !== "IMAGE" && rawType !== "AUDIO") {
        return NextResponse.json({ error: "Type de pièce jointe invalide." }, { status: 400 });
      }
      if (!(file instanceof File)) {
        return NextResponse.json({ error: "Fichier manquant." }, { status: 400 });
      }

      const check = validateUploadFile(rawType, file.type, file.size);
      if (!check.ok) {
        return NextResponse.json({ error: check.error }, { status: 400 });
      }

      const supabase = await createClient();
      const storedFileName = `${crypto.randomUUID()}.${check.ext}`;
      const storagePath = `${id}/${storedFileName}`;
      const { error: uploadError } = await supabase.storage
        .from("conversation-files")
        .upload(storagePath, new Uint8Array(await file.arrayBuffer()), {
          contentType: file.type,
          upsert: false,
        });
      if (uploadError) throw new Error(`Could not upload conversation attachment: ${uploadError.message}`);
      const rawDuration = formData.get("durationSec");
      const durationSec =
        rawDuration && !Number.isNaN(Number(rawDuration))
          ? Math.max(1, Math.round(Number(rawDuration)))
          : null;

      createdMessage = await createMessage({
        conversationId: id,
        senderId: user.id,
        senderRole: user.role,
        type: rawType,
        content: textContent,
        fileUrl: `/api/uploads/${id}/${storedFileName}`,
        fileName: file.name || storedFileName,
        fileSize: file.size,
        mimeType: file.type,
        durationSec,
      });
    } else {
      const body = await request.json();
      const text = typeof body.content === "string" ? body.content.trim() : "";
      if (!text || text.length > 4000) {
        return NextResponse.json(
          { error: "Le message doit contenir entre 1 et 4000 caractères." },
          { status: 400 }
        );
      }

      createdMessage = await createMessage({
        conversationId: id,
        senderId: user.id,
        senderRole: user.role,
        type: "TEXT",
        content: text,
      });
    }

    return NextResponse.json({ message: createdMessage }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Impossible d'envoyer le message." },
      { status: 500 }
    );
  }
}
