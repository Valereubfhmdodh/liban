import Link from "next/link";
import { Suspense } from "react";
import {
  ArrowRight,
  FileText,
  Mail,
  MessageSquare,
  MessagesSquare,
  Users,
} from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import { getAdminStats, listContactInquiries } from "@/lib/db";
import { PERMIT_STATUS_META, type PermitStatus } from "@/lib/types";

async function AdminDashboardInner() {
  await requireAdmin();
  const [stats, allInquiries] = await Promise.all([
    getAdminStats(),
    listContactInquiries(),
  ]);
  const inquiries = allInquiries.slice(0, 4);

  const statusOrder: PermitStatus[] = [
    "DEMANDE_RECUE",
    "EN_COURS_TRAITEMENT",
    "DOCUMENTS_A_COMPLETER",
    "DEMARCHE_EN_COURS",
    "DOSSIER_TERMINE",
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
            Statistiques générales
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Supervision en temps réel des utilisateurs, conversations et dossiers de permis.
          </p>
        </div>
        <div className="flex gap-2.5">
          <Link
            href="/admin/messagerie"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
          >
            <MessageSquare className="h-4 w-4" />
            Messagerie ({stats.unreadUserMessages} non lus)
          </Link>
        </div>
      </div>

      {/* 4 KPIs principaux */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">
              Utilisateurs inscrits
            </span>
            <Users className="h-4 w-4 text-blue-600" />
          </div>
          <p className="mt-2 text-3xl font-extrabold text-slate-900">
            {stats.totalUsers}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {stats.activeUsers} actifs · {stats.suspendedUsers} suspendus
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">
              Messages échangés
            </span>
            <MessageSquare className="h-4 w-4 text-indigo-600" />
          </div>
          <p className="mt-2 text-3xl font-extrabold text-slate-900">
            {stats.totalMessages}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {stats.unreadUserMessages} messages clients non lus
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">
              Conversations
            </span>
            <MessagesSquare className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="mt-2 text-3xl font-extrabold text-slate-900">
            {stats.totalConversations}
          </p>
          <p className="mt-1 text-xs text-slate-500">Discussions enregistrées</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">
              Dossiers de permis
            </span>
            <FileText className="h-4 w-4 text-amber-600" />
          </div>
          <p className="mt-2 text-3xl font-extrabold text-slate-900">
            {stats.totalApplications}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {stats.applicationsByStatus.DOSSIER_TERMINE} finalisés
          </p>
        </div>
      </div>

      {/* Répartition des dossiers + Dernières demandes */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">
              Dossiers par statut
            </h2>
            <Link
              href="/admin/demandes"
              className="text-xs font-semibold text-blue-600 hover:underline"
            >
              Gérer
            </Link>
          </div>

          <div className="mt-5 space-y-3.5">
            {statusOrder.map((st) => {
              const count = stats.applicationsByStatus[st];
              const pct =
                stats.totalApplications > 0
                  ? Math.round((count / stats.totalApplications) * 100)
                  : 0;
              return (
                <div key={st}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-700">
                      {PERMIT_STATUS_META[st].label}
                    </span>
                    <span className="font-bold text-slate-900">
                      {count} ({pct}%)
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-blue-600"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">
              Demandes de permis récentes
            </h2>
            <Link
              href="/admin/demandes"
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline"
            >
              Voir tout
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-4 divide-y divide-slate-100">
            {stats.recentApplications.map((app) => (
              <div
                key={app.id}
                className="flex flex-wrap items-center justify-between gap-2 py-3"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-slate-500">
                      {app.reference}
                    </span>
                    <span className="text-sm font-semibold text-slate-900">
                      {app.userName}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">{app.permitType}</p>
                </div>
                <span
                  className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
                    PERMIT_STATUS_META[app.status].colorClass
                  }`}
                >
                  {PERMIT_STATUS_META[app.status].label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Messages formulaire Contact */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex items-center gap-2">
          <Mail className="h-4 w-4 text-blue-600" />
          <h2 className="text-base font-bold text-slate-900">
            Demandes reçues via la page Contact ({stats.recentInquiriesCount})
          </h2>
        </div>

        {inquiries.length === 0 ? (
          <p className="mt-4 text-xs text-slate-500">
            Aucun message envoyé depuis le formulaire public pour le moment.
          </p>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {inquiries.map((inq) => (
              <div
                key={inq.id}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-bold text-slate-900">
                    {inq.fullName}
                  </p>
                  <span className="text-[11px] text-slate-400">
                    {new Date(inq.createdAt).toLocaleDateString("fr-FR")}
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  {inq.email} · {inq.phone}
                </p>
                <p className="mt-2 text-xs font-semibold text-blue-700">
                  {inq.subject}
                </p>
                <p className="mt-1 text-xs text-slate-700">{inq.message}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function AdminDashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl space-y-4">
          <div className="h-28 animate-pulse rounded-2xl bg-slate-200" />
          <div className="h-64 animate-pulse rounded-2xl bg-slate-200" />
        </div>
      }
    >
      <AdminDashboardInner />
    </Suspense>
  );
}
