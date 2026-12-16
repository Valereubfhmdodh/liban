import { Suspense } from "react";
import { MessagingWorkspace } from "@/components/MessagingWorkspace";
import { requireAdmin } from "@/lib/auth";

async function AdminMessagingInner({
  searchParams,
}: {
  searchParams: Promise<{ conversation?: string }>;
}) {
  const admin = await requireAdmin();
  const params = await searchParams;

  return (
    <div className="mx-auto max-w-6xl space-y-4">
      <div>
        <h1 className="text-xl font-extrabold text-slate-900">
          Messagerie Administration
        </h1>
        <p className="mt-0.5 text-sm text-slate-600">
          Consultez les discussions des utilisateurs, identifiez les messages non lus et répondez par écrit, audio ou photo.
        </p>
      </div>
      <MessagingWorkspace
        currentUserId={admin.id}
        currentUserRole="ADMIN"
        initialConversationId={params.conversation}
      />
    </div>
  );
}

export default function AdminMessagingPage(props: {
  searchParams: Promise<{ conversation?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="h-[540px] animate-pulse rounded-2xl bg-slate-200" />
      }
    >
      <AdminMessagingInner searchParams={props.searchParams} />
    </Suspense>
  );
}
