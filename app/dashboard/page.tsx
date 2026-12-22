import Link from "next/link";
import { Suspense } from "react";
import {
  ArrowRight,
  Bell,
  FileText,
  MessageSquare,
  PlusCircle,
  UserCheck,
} from "lucide-react";
import { requireUser } from "@/lib/auth";
import {
  getUnreadCountsForUser,
  listNotificationsForUser,
  listPermitsForUser,
} from "@/lib/db";
import { PERMIT_STATUS_META } from "@/lib/types";
import { getLocaleSettings } from "@/lib/locale-server";
import { translate } from "@/lib/i18n";

async function DashboardOverviewInner() {
  const [user, { locale }] = await Promise.all([
    requireUser(),
    getLocaleSettings(),
  ]);
  const t = (text: string) => translate(locale, text);
  const [permits, allNotifications, counts] = await Promise.all([
    listPermitsForUser(user.id),
    listNotificationsForUser(user.id),
    getUnreadCountsForUser(user.id, user.role),
  ]);
  const notifications = allNotifications.slice(0, 4);
  const latestPermit = permits[0] ?? null;

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
            {t("Bonjour")}, {user.fullName}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            {t("Suivez l'avancement de vos dossiers de permis et échangez directement avec votre conseiller.")}
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link
            href="/dashboard/messagerie"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white shadow-xs hover:bg-blue-700"
          >
            <MessageSquare className="h-4 w-4" />
            {t("Ouvrir ma messagerie")}
          </Link>
          <Link
            href="/dashboard/demandes"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <PlusCircle className="h-4 w-4 text-blue-600" />
            {t("Nouvelle demande")}
          </Link>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">
              {t("Mes dossiers")}
            </span>
            <FileText className="h-4 w-4 text-blue-600" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-slate-900">
            {permits.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">{t("Demandes enregistrées")}</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">
              {t("Messages non lus")}
            </span>
            <MessageSquare className="h-4 w-4 text-indigo-600" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-slate-900">
            {counts.unreadMessages}
          </p>
          <p className="mt-1 text-xs text-slate-500">{t("Réponses de l'administration")}</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">
              {t("Notifications")}
            </span>
            <Bell className="h-4 w-4 text-amber-600" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-slate-900">
            {counts.unreadNotifications}
          </p>
          <p className="mt-1 text-xs text-slate-500">{t("Alertes en attente")}</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">
              {t("Statut du compte")}
            </span>
            <UserCheck className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="mt-2 text-lg font-extrabold text-emerald-700">
            {t("Actif & Vérifié")}
          </p>
          <p className="mt-1 text-xs text-slate-500">{user.phone}</p>
        </div>
      </div>

      {/* Suivi du dernier dossier + notifications */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">
              {t("Suivi de votre dernier dossier")}
            </h2>
            <Link
              href="/dashboard/demandes"
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline"
            >
              {t("Tous mes dossiers")}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {latestPermit ? (
            <div className="mt-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-mono text-xs font-bold text-slate-500">
                    {latestPermit.reference}
                  </span>
                  <h3 className="text-base font-bold text-slate-900">
                    {t(latestPermit.permitType)}
                  </h3>
                </div>
                <span
                  className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                    PERMIT_STATUS_META[latestPermit.status].colorClass
                  }`}
                >
                  {t(PERMIT_STATUS_META[latestPermit.status].label)}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-5 gap-2">
                {[1, 2, 3, 4, 5].map((step) => {
                  const currentStep = PERMIT_STATUS_META[latestPermit.status].step;
                  const done = step <= currentStep;
                  return (
                    <div key={step} className="space-y-1.5">
                      <div
                        className={`h-2 rounded-full ${
                          done ? "bg-blue-600" : "bg-slate-200"
                        }`}
                      />
                      <p className="text-[10px] font-medium text-slate-500">
                        {t("Étape")} {step}
                      </p>
                    </div>
                  );
                })}
              </div>

              <p className="mt-4 text-xs text-slate-600">
                {t(PERMIT_STATUS_META[latestPermit.status].description)}
              </p>

              {latestPermit.adminObservations && (
                <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-950">
                  <p className="font-bold">{t("Observation de l'administration :")}</p>
                  <p className="mt-1">{latestPermit.adminObservations}</p>
                </div>
              )}
            </div>
          ) : (
            <div className="mt-6 rounded-xl border border-dashed border-slate-200 bg-slate-50 p-6 text-center">
              <p className="text-sm font-medium text-slate-700">
                {t("Vous n'avez pas encore déposé de demande de permis.")}
              </p>
              <Link
                href="/dashboard/demandes"
                className="mt-3 inline-flex rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
              >
                {t("Créer ma première demande")}
              </Link>
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">
              {t("Dernières notifications")}
            </h2>
            <Link
              href="/dashboard/notifications"
              className="text-xs font-semibold text-blue-600 hover:underline"
            >
              {t("Tout voir")}
            </Link>
          </div>

          <div className="mt-4 space-y-3">
            {notifications.length === 0 ? (
              <p className="py-6 text-center text-xs text-slate-500">
                {t("Aucune notification récente.")}
              </p>
            ) : (
              notifications.map((n) => (
                <Link
                  key={n.id}
                  href={n.link || "/dashboard/notifications"}
                  className={`block rounded-xl border p-3.5 transition hover:bg-slate-50 ${
                    n.isRead
                      ? "border-slate-100 bg-white"
                      : "border-blue-200 bg-blue-50/50"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold text-slate-900">{t(n.title)}</p>
                    {!n.isRead && (
                      <span className="h-2 w-2 shrink-0 rounded-full bg-blue-600" />
                    )}
                  </div>
                  <p className="mt-1 text-xs text-slate-600 line-clamp-2">
                    {t(n.body)}
                  </p>
                </Link>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl space-y-4">
          <div className="h-28 animate-pulse rounded-2xl bg-slate-200" />
          <div className="h-64 animate-pulse rounded-2xl bg-slate-200" />
        </div>
      }
    >
      <DashboardOverviewInner />
    </Suspense>
  );
}
