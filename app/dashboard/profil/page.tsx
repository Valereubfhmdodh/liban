"use client";

import { useEffect, useRef, useState } from "react";
import { Camera, CheckCircle2, Mail, Phone, Save, User } from "lucide-react";
import type { PublicUser } from "@/lib/types";
import { useLocale } from "@/lib/locale-context";

export default function UserProfilePage() {
  const { t } = useLocale();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [user, setUser] = useState<PublicUser | null>(null);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/auth/me", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (data.user) {
          setUser(data.user);
          setFullName(data.user.fullName);
          setPhone(data.user.phone);
        }
      });
  }, []);

  async function handleAvatarChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    setMessage(null);
    if (file.size > 5 * 1024 * 1024) {
      setError(t("La photo ne doit pas dépasser 5 Mo."));
      return;
    }

    setUploadingAvatar(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/profile/avatar", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(t(data.error ?? "Impossible de mettre à jour la photo."));
      } else {
        setUser(data.user);
        setMessage(t("Photo de profil mise à jour avec succès."));
      }
    } catch {
      setError(t("Erreur réseau lors de l'envoi de la photo."));
    } finally {
      setUploadingAvatar(false);
      e.target.value = "";
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    setError(null);

    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, phone }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(t(data.error ?? "Impossible de mettre à jour le profil."));
      } else {
        setUser(data.user);
        setMessage(t("Vos informations ont été mises à jour avec succès."));
      }
    } catch {
      setError(t("Erreur réseau."));
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-xl font-extrabold text-slate-900">{t("Mon profil")}</h1>
        <p className="mt-1 text-sm text-slate-600">
          {t("Consultez et mettez à jour votre photo de profil et vos coordonnées personnelles.")}
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        {message && (
          <div className="mb-5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            {message}
          </div>
        )}
        {error && (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Photo de profil */}
        <div className="mb-7 flex flex-wrap items-center gap-5 border-b border-slate-100 pb-6">
          <div className="relative h-20 w-20 overflow-hidden rounded-full border border-slate-200 bg-slate-100">
            {user?.avatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={user.avatarUrl}
                alt={user.fullName}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-slate-400">
                <User className="h-8 w-8" />
              </div>
            )}
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900">{t("Photo de profil")}</p>
            <p className="mt-0.5 text-xs text-slate-500">
              {t("Visible par l'administration pour vous identifier dans la messagerie et vos dossiers.")}
            </p>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              onChange={handleAvatarChange}
              className="hidden"
            />
            <button
              type="button"
              disabled={uploadingAvatar}
              onClick={() => fileInputRef.current?.click()}
              className="mt-2.5 inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
            >
              <Camera className="h-3.5 w-3.5 text-blue-600" />
              {uploadingAvatar ? t("Envoi en cours...") : t("Modifier ma photo")}
            </button>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-5">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              {t("Nom et prénom")}
            </label>
            <div className="relative">
              <User className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3.5 text-sm text-slate-900 outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              {t("Adresse e-mail")}
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
              <input
                type="email"
                disabled
                value={user?.email ?? ""}
                className="w-full rounded-xl border border-slate-200 bg-slate-100 py-2.5 pl-10 pr-3.5 text-sm text-slate-500"
              />
            </div>
            <p className="mt-1 text-xs text-slate-400">
              {t("L'adresse e-mail identifie votre compte. Contactez l'administration pour la modifier.")}
            </p>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              {t("Numéro de téléphone")}
            </label>
            <div className="relative">
              <Phone className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3.5 text-sm text-slate-900 outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={saving || !user}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-blue-700 disabled:opacity-60"
            >
              <Save className="h-4 w-4" />
              {saving ? t("Enregistrement...") : t("Enregistrer les modifications")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
