import { Suspense } from "react";
import { MessagingWorkspace } from "@/components/MessagingWorkspace";
import { requireUser } from "@/lib/auth";

async function UserMessagingInner() {
  const user = await requireUser();
  return (
    <div className="mx-auto max-w-6xl space-y-4">
      <div>
        <h1 className="text-xl font-extrabold text-slate-900">Ma messagerie</h1>
        <p className="mt-0.5 text-sm text-slate-600">
          Envoyez des messages écrits, des messages vocaux et des photos de vos justificatifs à l&apos;administration.
        </p>
      </div>
      <MessagingWorkspace currentUserId={user.id} currentUserRole="USER" />
    </div>
  );
}

export default function UserMessagingPage() {
  return (
    <Suspense
      fallback={
        <div className="h-[540px] animate-pulse rounded-2xl bg-slate-200" />
      }
    >
      <UserMessagingInner />
    </Suspense>
  );
}
