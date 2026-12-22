"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { FileText, MessageSquare, Plus, X } from "lucide-react";
import {
  PERMIT_STATUS_META,
  PERMIT_TYPES,
  type PermitApplication,
} from "@/lib/types";
import { useLocale } from "@/lib/locale-context";

const ORDERED_STEPS = [
  "DEMANDE_RECUE",
  "EN_COURS_TRAITEMENT",
  "DOCUMENTS_A_COMPLETER",
  "DEMARCHE_EN_COURS",
  "DOSSIER_TERMINE",
] as const;

export default function UserPermitsPage() {
  const { t, locale } = useLocale();
  const [applications, setApplications] = useState<PermitApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  const [permitType, setPermitType] = useState<string>(PERMIT_TYPES[0]);
  const [applicantNotes, setApplicantNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchApplications = useCallback(async () => {
    try {
      const res = await fetch("/api/permits", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setApplications(data.applications ?? []);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchApplications();
    const es = new EventSource("/api/realtime");
    es.onmessage = (evt) => {
      try {
        const payload = JSON.parse(evt.data);
        if (payload.type === "dossier:updated") {
          void fetchApplications();
        }
      } catch {
        // ignore
      }
    };
    return () => es.close();
  }, [fetchApplications]);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/permits", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ permitType, applicantNotes }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(t(data.error ?? "Impossible de déposer la demande."));
      } else {
        setApplicantNotes("");
        setShowModal(false);
        await fetchApplications();
      }
    } catch {
      setError(t("Erreur réseau."));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900">
            {t("Mes demandes de permis")}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            {t("Suivez l'évolution détaillée de vos dossiers et consultez les retours de l'administration.")}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-blue-700"
        >
          <Plus className="h-4 w-4" />
          {t("Nouvelle demande")}
        </button>
      </div>

      {loading ? (
        <div className="h-48 animate-pulse rounded-2xl bg-slate-200" />
      ) : applications.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <FileText className="mx-auto h-9 w-9 text-slate-300" />
          <p className="mt-3 text-sm font-medium text-slate-700">
            {t("Aucune demande de permis enregistrée.")}
          </p>
          <button
            type="button"
            onClick={() => setShowModal(true)}
            className="mt-4 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
          >
            {t("Déposer un dossier")}
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          {applications.map((app) => {
            const meta = PERMIT_STATUS_META[app.status];
            return (
              <div
                key={app.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs font-bold text-slate-700">
                        {app.reference}
                      </span>
                      <span className="text-xs text-slate-400">
                        {t("Créé le")}{" "}
                        {new Date(app.createdAt).toLocaleDateString(locale)}
                      </span>
                    </div>
                    <h2 className="mt-2 text-lg font-bold text-slate-900">
                      {t(app.permitType)}
                    </h2>
                  </div>
                  <span
                    className={`rounded-full border px-3 py-1 text-xs font-semibold ${meta.colorClass}`}
                  >
                    {t(meta.label)}
                  </span>
                </div>

                {/* 5-step tracker */}
                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
                  {ORDERED_STEPS.map((st, idx) => {
                    const stepMeta = PERMIT_STATUS_META[st];
                    const activeOrDone = idx + 1 <= meta.step;
                    const isCurrent = st === app.status;
                    return (
                      <div key={st} className="space-y-1.5">
                        <div
                          className={`h-2 rounded-full transition-colors ${
                            isCurrent
                              ? "bg-blue-600"
                              : activeOrDone
                                ? "bg-emerald-500"
                                : "bg-slate-200"
                          }`}
                        />
                        <p
                          className={`text-[11px] leading-tight ${
                            activeOrDone
                              ? "font-semibold text-slate-800"
                              : "text-slate-400"
                          }`}
                        >
                          {stepMeta.label}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5 grid grid-cols-1 gap-4 border-t border-slate-100 pt-4 md:grid-cols-2">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      {t("Votre précision initiale")}
                    </p>
                    <p className="mt-1 text-sm text-slate-700">
                      {app.applicantNotes}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      {t("Observations de l'administration")}
                    </p>
                    <p className="mt-1 text-sm text-slate-700">
                      {app.adminObservations ||
                        t("Aucune observation complémentaire pour le moment.")}
                    </p>
                  </div>
                </div>

                {app.status === "DOCUMENTS_A_COMPLETER" && (
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
                    <p className="text-xs font-medium text-amber-900">
                      {t("Des pièces complémentaires sont attendues. Envoyez-les directement en photo via la messagerie.")}
                    </p>
                    <Link
                      href="/dashboard/messagerie"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-700"
                    >
                      <MessageSquare className="h-3.5 w-3.5" />
                      {t("Envoyer mes documents")}
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Modal Nouvelle Demande */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold text-slate-900">
                {t("Nouvelle demande de permis")}
              </h2>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {error && (
              <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-700">
                {error}
              </div>
            )}

            <form onSubmit={handleCreate} className="mt-4 space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  {t("Catégorie / Démarche souhaitée")}
                </label>
                <select
                  value={permitType}
                  onChange={(e) => setPermitType(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500"
                >
                  {PERMIT_TYPES.map((pt) => (
                    <option key={pt} value={pt}>
                      {t(pt)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  {t("Précisions sur votre dossier")}
                </label>
                <textarea
                  rows={4}
                  required
                  value={applicantNotes}
                  onChange={(e) => setApplicantNotes(e.target.value)}
                  placeholder={t("Ex : Première demande, code de la route obtenu, pièces prêtes à envoyer...")}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  {t("Annuler")}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="rounded-xl bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
                >
                  {submitting ? t("Enregistrement...") : t("Déposer ma demande")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
