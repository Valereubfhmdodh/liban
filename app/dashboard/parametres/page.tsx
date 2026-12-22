"use client";

import { useEffect, useState } from "react";
import { Bell, CheckCircle2, Lock, Save } from "lucide-react";
import type { PublicUser } from "@/lib/types";
import { PasswordInput } from "@/components/PasswordInput";
import { useLocale } from "@/lib/locale-context";

export default function SettingsPage() {
  const { t } = useLocale();
  const [user, setUser] = useState<PublicUser | null>(null);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [soundNotifications, setSoundNotifications] = useState(true);
  const [prefMessage, setPrefMessage] = useState<string | null>(null);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [pwMessage, setPwMessage] = useState<string | null>(null);
  const [pwError, setPwError] = useState<string | null>(null);
  const [savingPref, setSavingPref] = useState(false);
  const [savingPw, setSavingPw] = useState(false);

  useEffect(() => {
    fetch("/api/auth/me", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (data.user) {
          setUser(data.user);
          setEmailNotifications(data.user.emailNotifications);
          setSoundNotifications(data.user.soundNotifications);
        }
      });
  }, []);

  async function savePreferences(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;
    setSavingPref(true);
    setPrefMessage(null);
    const res = await fetch("/api/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName: user.fullName,
        phone: user.phone,
        emailNotifications,
        soundNotifications,
      }),
    });
    if (res.ok) {
      setPrefMessage(t("Préférences enregistrées."));
    }
    setSavingPref(false);
  }

  async function changePassword(e: React.FormEvent) {
    e.preventDefault();
    setSavingPw(true);
    setPwMessage(null);
    setPwError(null);
    const res = await fetch("/api/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        currentPassword,
        newPassword,
        confirmPassword,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setPwError(t(data.error ?? "Erreur lors de la modification."));
    } else {
      setPwMessage(data.message);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    }
    setSavingPw(false);
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-xl font-extrabold text-slate-900">{t("Paramètres")}</h1>
        <p className="mt-1 text-sm text-slate-600">
          {t("Gérez vos préférences de notification et la sécurité de votre compte.")}
        </p>
      </div>

      {/* Préférences */}
      <form
        onSubmit={savePreferences}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
      >
        <div className="flex items-center gap-2.5">
          <Bell className="h-5 w-5 text-blue-600" />
          <h2 className="text-base font-bold text-slate-900">
            {t("Alertes & Notifications")}
          </h2>
        </div>

        {prefMessage && (
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs text-emerald-800">
            <CheckCircle2 className="h-4 w-4" />
            {prefMessage}
          </div>
        )}

        <div className="mt-4 space-y-3">
          <label className="flex items-center justify-between rounded-xl border border-slate-200 p-4">
            <div>
              <p className="text-sm font-semibold text-slate-900">
                {t("Alertes par e-mail")}
              </p>
              <p className="text-xs text-slate-500">
                {t("Recevoir un récapitulatif lors des mises à jour importantes de dossier.")}
              </p>
            </div>
            <input
              type="checkbox"
              checked={emailNotifications}
              onChange={(e) => setEmailNotifications(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-blue-600"
            />
          </label>

          <label className="flex items-center justify-between rounded-xl border border-slate-200 p-4">
            <div>
              <p className="text-sm font-semibold text-slate-900">
                {t("Alertes visuelles temps réel")}
              </p>
              <p className="text-xs text-slate-500">
                {t("Notification instantanée à l'arrivée d'un message de l'administration.")}
              </p>
            </div>
            <input
              type="checkbox"
              checked={soundNotifications}
              onChange={(e) => setSoundNotifications(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-blue-600"
            />
          </label>
        </div>

        <button
          type="submit"
          disabled={savingPref || !user}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
        >
          <Save className="h-4 w-4" />
          {savingPref ? t("Enregistrement...") : t("Sauvegarder")}
        </button>
      </form>

      {/* Mot de passe */}
      <form
        onSubmit={changePassword}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
      >
        <div className="flex items-center gap-2.5">
          <Lock className="h-5 w-5 text-blue-600" />
          <h2 className="text-base font-bold text-slate-900">
            {t("Modifier mon mot de passe")}
          </h2>
        </div>

        {pwMessage && (
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs text-emerald-800">
            <CheckCircle2 className="h-4 w-4" />
            {pwMessage}
          </div>
        )}
        {pwError && (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-700">
            {pwError}
          </div>
        )}

        <div className="mt-4 space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              {t("Mot de passe actuel")}
            </label>
            <PasswordInput
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 pr-11 text-sm outline-none focus:border-blue-500"
            />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                {t("Nouveau mot de passe")}
              </label>
              <PasswordInput
                required
                minLength={8}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 pr-11 text-sm outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                {t("Confirmer")}
              </label>
              <PasswordInput
                required
                minLength={8}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 pr-11 text-sm outline-none focus:border-blue-500"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={savingPw}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60"
        >
          {savingPw ? t("Mise à jour...") : t("Changer le mot de passe")}
        </button>
      </form>
    </div>
  );
}
