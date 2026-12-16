"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Plus, Save, Trash2 } from "lucide-react";
import type { SiteContentData } from "@/lib/types";

export default function AdminContentPage() {
  const [content, setContent] = useState<SiteContentData | null>(null);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/site-content", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (data.content) setContent(data.content);
      });
  }, []);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!content) return;
    setSaving(true);
    setSavedMsg(null);
    setError(null);

    try {
      const res = await fetch("/api/site-content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Impossible de sauvegarder.");
      } else {
        setContent(data.content);
        setSavedMsg("Contenus publics mis à jour avec succès !");
      }
    } catch {
      setError("Erreur réseau.");
    } finally {
      setSaving(false);
    }
  }

  if (!content) {
    return <div className="h-64 animate-pulse rounded-2xl bg-slate-200" />;
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="text-xl font-extrabold text-slate-900">
          Gestion des contenus du site
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Modifiez en direct les textes de présentation, les services proposés et les coordonnées affichées sur les pages publiques.
        </p>
      </div>

      {savedMsg && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          <CheckCircle2 className="h-4 w-4" />
          {savedMsg}
        </div>
      )}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        {/* Identité & Accueil */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
          <h2 className="text-base font-bold text-slate-900">
            Identité & Bannière d&apos;accueil
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                Nom de l&apos;entreprise
              </label>
              <input
                type="text"
                required
                value={content.companyName}
                onChange={(e) =>
                  setContent({ ...content, companyName: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                Slogan (Footer)
              </label>
              <input
                type="text"
                required
                value={content.tagline}
                onChange={(e) =>
                  setContent({ ...content, tagline: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">
              Titre principal (Hero)
            </label>
            <input
              type="text"
              required
              value={content.heroTitle}
              onChange={(e) =>
                setContent({ ...content, heroTitle: e.target.value })
              }
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">
              Sous-titre Hero
            </label>
            <textarea
              rows={3}
              required
              value={content.heroSubtitle}
              onChange={(e) =>
                setContent({ ...content, heroSubtitle: e.target.value })
              }
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-blue-500"
            />
          </div>
        </section>

        {/* Page À propos */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
          <h2 className="text-base font-bold text-slate-900">
            Page À propos
          </h2>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">
              Histoire de l&apos;entreprise
            </label>
            <textarea
              rows={3}
              required
              value={content.aboutHistory}
              onChange={(e) =>
                setContent({ ...content, aboutHistory: e.target.value })
              }
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-blue-500"
            />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                Mission
              </label>
              <textarea
                rows={3}
                required
                value={content.aboutMission}
                onChange={(e) =>
                  setContent({ ...content, aboutMission: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                Vision
              </label>
              <textarea
                rows={3}
                required
                value={content.aboutVision}
                onChange={(e) =>
                  setContent({ ...content, aboutVision: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-blue-500"
              />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">
              Engagement client
            </label>
            <textarea
              rows={2}
              required
              value={content.aboutCommitment}
              onChange={(e) =>
                setContent({ ...content, aboutCommitment: e.target.value })
              }
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-blue-500"
            />
          </div>
        </section>

        {/* Services */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">
              Services affichés ({content.services.length})
            </h2>
            <button
              type="button"
              onClick={() =>
                setContent({
                  ...content,
                  services: [
                    ...content.services,
                    {
                      id: `srv-${Date.now()}`,
                      title: "Nouveau service",
                      description:
                        "Description détaillée du service d'accompagnement.",
                      badge: "Nouveau",
                      duration: "Sous 48h",
                      features: ["Suivi personnalisé", "Messagerie directe"],
                    },
                  ],
                })
              }
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Plus className="h-3.5 w-3.5" />
              Ajouter un service
            </button>
          </div>

          <div className="space-y-4">
            {content.services.map((srv, idx) => (
              <div
                key={srv.id}
                className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500">
                    Service #{idx + 1}
                  </span>
                  {content.services.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setContent({
                          ...content,
                          services: content.services.filter(
                            (_, i) => i !== idx
                          ),
                        })
                      }
                      className="text-rose-600 hover:text-rose-700"
                      title="Supprimer ce service"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <input
                    type="text"
                    required
                    value={srv.title}
                    onChange={(e) => {
                      const next = [...content.services];
                      next[idx] = { ...srv, title: e.target.value };
                      setContent({ ...content, services: next });
                    }}
                    placeholder="Titre"
                    className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs outline-none"
                  />
                  <input
                    type="text"
                    required
                    value={srv.badge}
                    onChange={(e) => {
                      const next = [...content.services];
                      next[idx] = { ...srv, badge: e.target.value };
                      setContent({ ...content, services: next });
                    }}
                    placeholder="Badge"
                    className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs outline-none"
                  />
                  <input
                    type="text"
                    required
                    value={srv.duration}
                    onChange={(e) => {
                      const next = [...content.services];
                      next[idx] = { ...srv, duration: e.target.value };
                      setContent({ ...content, services: next });
                    }}
                    placeholder="Délai"
                    className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs outline-none"
                  />
                </div>
                <textarea
                  rows={2}
                  required
                  value={srv.description}
                  onChange={(e) => {
                    const next = [...content.services];
                    next[idx] = { ...srv, description: e.target.value };
                    setContent({ ...content, services: next });
                  }}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs outline-none"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Coordonnées & Mentions */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
          <h2 className="text-base font-bold text-slate-900">
            Coordonnées, réseaux & mentions légales
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                Téléphone
              </label>
              <input
                type="text"
                required
                value={content.contactPhone}
                onChange={(e) =>
                  setContent({ ...content, contactPhone: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                E-mail de contact
              </label>
              <input
                type="email"
                required
                value={content.contactEmail}
                onChange={(e) =>
                  setContent({ ...content, contactEmail: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                Adresse physique
              </label>
              <input
                type="text"
                required
                value={content.contactAddress}
                onChange={(e) =>
                  setContent({ ...content, contactAddress: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                Horaires d&apos;ouverture
              </label>
              <input
                type="text"
                required
                value={content.contactHours}
                onChange={(e) =>
                  setContent({ ...content, contactHours: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                Facebook URL
              </label>
              <input
                type="text"
                value={content.socialFacebook}
                onChange={(e) =>
                  setContent({ ...content, socialFacebook: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                Instagram URL
              </label>
              <input
                type="text"
                value={content.socialInstagram}
                onChange={(e) =>
                  setContent({ ...content, socialInstagram: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                WhatsApp URL
              </label>
              <input
                type="text"
                value={content.socialWhatsapp}
                onChange={(e) =>
                  setContent({ ...content, socialWhatsapp: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">
              Mentions légales (Footer & Conditions)
            </label>
            <textarea
              rows={2}
              required
              value={content.legalCompanyInfo}
              onChange={(e) =>
                setContent({ ...content, legalCompanyInfo: e.target.value })
              }
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs outline-none focus:border-blue-500"
            />
          </div>
        </section>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 disabled:opacity-60"
          >
            <Save className="h-4 w-4" />
            {saving ? "Enregistrement..." : "Publier les modifications"}
          </button>
        </div>
      </form>
    </div>
  );
}
