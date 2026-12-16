"use client";

import { useCallback, useEffect, useState } from "react";
import { CheckCircle2, Edit3, Filter, X } from "lucide-react";
import {
  PERMIT_STATUS_META,
  type PermitApplication,
  type PermitStatus,
} from "@/lib/types";

const STATUS_OPTIONS: Array<{ value: PermitStatus; label: string }> = [
  { value: "DEMANDE_RECUE", label: "Demande reçue" },
  { value: "EN_COURS_TRAITEMENT", label: "Dossier en cours de traitement" },
  { value: "DOCUMENTS_A_COMPLETER", label: "Documents à compléter" },
  { value: "DEMARCHE_EN_COURS", label: "Démarche en cours" },
  { value: "DOSSIER_TERMINE", label: "Dossier terminé" },
];

export default function AdminPermitsPage() {
  const [applications, setApplications] = useState<PermitApplication[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [loading, setLoading] = useState(true);

  const [selected, setSelected] = useState<PermitApplication | null>(null);
  const [status, setStatus] = useState<PermitStatus>("DEMANDE_RECUE");
  const [observations, setObservations] = useState("");
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const loadPermits = useCallback(async (filter: string) => {
    try {
      const url =
        filter && filter !== "ALL"
          ? `/api/permits?status=${encodeURIComponent(filter)}`
          : "/api/permits";
      const res = await fetch(url, { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setApplications(data.applications ?? []);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadPermits(statusFilter);
  }, [loadPermits, statusFilter]);

  function openManage(app: PermitApplication) {
    setSelected(app);
    setStatus(app.status);
    setObservations(app.adminObservations);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!selected) return;
    setSaving(true);
    const res = await fetch(`/api/permits/${selected.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, adminObservations: observations }),
    });
    if (res.ok) {
      setToast(
        `Dossier ${selected.reference} mis à jour. L'utilisateur a été notifié.`
      );
      setSelected(null);
      await loadPermits(statusFilter);
    }
    setSaving(false);
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900">
            Gestion des demandes de permis
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Consultez les dossiers, ajoutez des observations et informez automatiquement les candidats.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-slate-400" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm outline-none focus:border-blue-500"
          >
            <option value="ALL">Tous les statuts</option>
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {toast && (
        <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4" />
            {toast}
          </span>
          <button type="button" onClick={() => setToast(null)}>
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <div className="space-y-4">
        {loading ? (
          <div className="h-48 animate-pulse rounded-2xl bg-slate-200" />
        ) : applications.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
            Aucun dossier ne correspond à ce filtre.
          </div>
        ) : (
          applications.map((app) => {
            const meta = PERMIT_STATUS_META[app.status];
            return (
              <div
                key={app.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs font-bold text-slate-700">
                        {app.reference}
                      </span>
                      <span className="text-sm font-bold text-slate-900">
                        {app.userName}
                      </span>
                      <span className="text-xs text-slate-500">
                        ({app.userEmail})
                      </span>
                    </div>
                    <p className="mt-1.5 text-base font-semibold text-blue-700">
                      {app.permitType}
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <span
                      className={`rounded-full border px-3 py-1 text-xs font-semibold ${meta.colorClass}`}
                    >
                      {meta.label}
                    </span>
                    <button
                      type="button"
                      onClick={() => openManage(app)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      Mettre à jour
                    </button>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 border-t border-slate-100 pt-4 md:grid-cols-2">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Note du candidat
                    </p>
                    <p className="mt-1 text-sm text-slate-700">
                      {app.applicantNotes}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Observations de l&apos;administration
                    </p>
                    <p className="mt-1 text-sm text-slate-700">
                      {app.adminObservations || "Aucune observation saisie."}
                    </p>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Modal mise à jour dossier */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Dossier {selected.reference}
                </h2>
                <p className="text-xs text-slate-500">
                  {selected.userName} · {selected.permitType}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-4 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Statut du dossier
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as PermitStatus)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500"
                >
                  {STATUS_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Observations pour le candidat
                </label>
                <textarea
                  rows={4}
                  value={observations}
                  onChange={(e) => setObservations(e.target.value)}
                  placeholder="Précisez les documents manquants ou les prochaines étapes..."
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-blue-600 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
                >
                  {saving ? "Mise à jour..." : "Enregistrer et notifier"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
