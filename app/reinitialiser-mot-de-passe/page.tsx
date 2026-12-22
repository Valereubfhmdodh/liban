"use client";

import Link from "next/link";
import { useState } from "react";
import { Car, CheckCircle2, Lock } from "lucide-react";
import { PasswordInput } from "@/components/PasswordInput";
import { useLocale } from "@/lib/locale-context";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

function ResetPasswordForm() {
  const { t } = useLocale();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password, confirmPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(t(data.error ?? "Impossible de réinitialiser le mot de passe."));
      } else {
        setDone(true);
      }
    } catch {
      setError(t("Erreur réseau."));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      {error && (
        <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {done ? (
        <div className="space-y-4 text-center">
          <CheckCircle2 className="mx-auto h-11 w-11 text-emerald-600" />
          <h2 className="text-lg font-bold text-slate-900">
            {t("Mot de passe modifié")}
          </h2>
          <p className="text-sm text-slate-600">
            {t("Vous pouvez maintenant vous connecter avec votre nouveau mot de passe.")}
          </p>
          <Link
            href="/connexion"
            className="inline-flex rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            {t("Aller à la connexion")}
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              {t("Nouveau mot de passe (8 caractères min.)")}
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
              <PasswordInput
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-11 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              {t("Confirmer le nouveau mot de passe")}
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
              <PasswordInput
                required
                minLength={8}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-11 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
          >
            {loading ? t("Enregistrement...") : t("Réinitialiser le mot de passe")}
          </button>
        </form>
      )}
    </div>
  );
}

export default function ResetPasswordPage() {
  const { t } = useLocale();
  return (
    <div className="flex min-h-screen flex-col justify-center bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-md">
        <div className="mb-3 flex justify-end">
          <LanguageSwitcher />
        </div>
        <Link
          href="/"
          className="mx-auto flex w-fit items-center gap-2.5 text-slate-900"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
            <Car className="h-5 w-5" />
          </span>
          <span className="text-xl font-bold tracking-tight">PermisPro</span>
        </Link>
        <h1 className="mt-6 text-center text-2xl font-extrabold tracking-tight text-slate-900">
          {t("Nouveau mot de passe")}
        </h1>
      </div>

      <div className="mx-auto mt-8 w-full max-w-md">
        <ResetPasswordForm />
      </div>
    </div>
  );
}
