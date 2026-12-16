import { Suspense } from "react";
import { DashboardShell } from "@/components/DashboardShell";
import { requireAdmin } from "@/lib/auth";

async function AdminLayoutInner({ children }: { children: React.ReactNode }) {
  const admin = await requireAdmin();
  return (
    <DashboardShell user={admin} mode="admin">
      {children}
    </DashboardShell>
  );
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm text-slate-500">
          Chargement du panneau d&apos;administration...
        </div>
      }
    >
      <AdminLayoutInner>{children}</AdminLayoutInner>
    </Suspense>
  );
}
