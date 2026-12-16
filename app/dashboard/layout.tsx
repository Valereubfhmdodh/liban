import { redirect } from "next/navigation";
import { Suspense } from "react";
import { DashboardShell } from "@/components/DashboardShell";
import { requireUser } from "@/lib/auth";

async function UserLayoutInner({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  if (user.role === "USER" && !user.avatarUrl) {
    redirect("/completer-profil");
  }
  return (
    <DashboardShell user={user} mode="user">
      {children}
    </DashboardShell>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm text-slate-500">
          Chargement de votre espace personnel...
        </div>
      }
    >
      <UserLayoutInner>{children}</UserLayoutInner>
    </Suspense>
  );
}
