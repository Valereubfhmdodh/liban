import { getSessionUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

type EventRow = Record<string, unknown>;

export async function GET() {
  const user = await getSessionUser();
  if (!user) return new Response("Non autorisé", { status: 401 });

  const supabase = await createClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session) return new Response("Non autorisé", { status: 401 });
  supabase.realtime.setAuth(session.access_token);

  const encoder = new TextEncoder();
  let cleanup: (() => void) | null = null;
  const stream = new ReadableStream({
    start(controller) {
      const send = (event: unknown) => {
        try {
          controller.enqueue(encoder.encode(`data: ${JSON.stringify(event)}\n\n`));
        } catch {
          // The client closed the stream.
        }
      };

      const emitMessageEvent = async (payload: {
        new: EventRow;
        eventType: string;
      }) => {
        const row = payload.new;
        if (typeof row.conversation_id !== "string") return;
        const { data: conversation, error } = await supabase
          .from("conversations")
          .select("user_id")
          .eq("id", row.conversation_id)
          .maybeSingle();
        if (error || !conversation) return;

        if (payload.eventType === "INSERT") {
          send({
            type: "message:new",
            conversationId: row.conversation_id,
            targetUserId: conversation.user_id,
            messageId: row.id,
            senderRole: row.sender_role,
          });
        } else if (payload.eventType === "UPDATE" && row.is_read === true) {
          send({
            type: "message:read",
            conversationId: row.conversation_id,
            targetUserId: conversation.user_id,
            readerRole: user.role,
          });
        }
      };

      send({ type: "connected", userId: user.id });
      const channel = supabase
        .channel(`activity:${user.id}`)
        .on(
          "postgres_changes",
          { event: "*", schema: "public", table: "messages" },
          (payload) => {
            void emitMessageEvent({
              new: payload.new as EventRow,
              eventType: payload.eventType,
            });
          }
        )
        .on(
          "postgres_changes",
          { event: "INSERT", schema: "public", table: "notifications" },
          (payload) => {
            const row = payload.new as EventRow;
            if (typeof row.user_id !== "string" || typeof row.id !== "string") return;
            send({
              type: "notification:new",
              targetUserId: row.user_id,
              notificationId: row.id,
            });
          }
        )
        .on(
          "postgres_changes",
          { event: "*", schema: "public", table: "permit_applications" },
          (payload) => {
            const row = payload.new as EventRow;
            if (typeof row.user_id !== "string" || typeof row.id !== "string") return;
            send({
              type: "dossier:updated",
              targetUserId: row.user_id,
              applicationId: row.id,
            });
          }
        )
        .subscribe((status) => {
          if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
            send({ type: "realtime:error", message: "Connexion temps réel interrompue." });
          }
        });

      const heartbeat = setInterval(() => {
        try {
          controller.enqueue(encoder.encode(": ping\n\n"));
        } catch {
          clearInterval(heartbeat);
        }
      }, 20_000);

      cleanup = () => {
        clearInterval(heartbeat);
        void supabase.removeChannel(channel);
      };
    },
    cancel() {
      cleanup?.();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}
