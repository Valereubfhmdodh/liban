"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { ArrowRight, Car, Lock, Mail } from "lucide-react";
import { PasswordInput } from "@/components/PasswordInput";
import { useLocale } from "@/lib/locale-context";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

function ConnexionForm() {
  const { t } = useLocale();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTarget = searchParams.get("redirect");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submitCredentials(targetEmail: string, targetPassword: string) {
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: targetEmail, password: targetPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(t(data.error ?? "Identifiants incorrects."));
        setLoading(false);
        return;
      }

      const defaultDest = data.user.role === "ADMIN" ? "/admin" : "/dashboard";
      router.push(redirectTarget || defaultDest);
      router.refresh();
    } catch {
      setError(t("Erreur réseau. Veuillez réessayer."));
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    void submitCredentials(email, password);
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      {error && (
        <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            {t("Adresse e-mail")}
          </label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nom@exemple.fr"
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-11 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15"
            />
          </div>
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label className="text-sm font-medium text-slate-700">
              {t("Mot de passe")}
            </label>
            <Link
              href="/mot-de-passe-oublie"
              className="text-xs font-semibold text-blue-600 hover:underline"
            >
              {t("Mot de passe oublié ?")}
            </Link>
          </div>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
            <PasswordInput
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-60"
        >
          {loading ? t("Connexion...") : t("Se connecter")}
          <ArrowRight className="h-4 w-4" />
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600">
        {t("Pas encore de compte ?")}{" "}
        <Link href="/inscription" className="font-semibold text-blue-600 hover:underline">
          {t("Créer un compte")}
        </Link>
      </p>
    </div>
  );
}

export default function ConnexionPage() {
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
          <span className="text-xl font-bold tracking-tight">PermisPro
          </span>
        </Link>
        <h1 className="mt-6 text-center text-2xl font-extrabold tracking-tight text-slate-900">
          {t("Connexion à votre espace")}
        </h1>
        <p className="mt-2 text-center text-sm text-slate-600">
          {t("Accédez à vos dossiers de permis et à votre messagerie sécurisée.")}
        </p>
      </div>

      <div className="mx-auto mt-8 w-full max-w-md">
        <Suspense
          fallback={
            <div className="h-80 animate-pulse rounded-2xl border border-slate-200 bg-white" />
          }
        >
          <ConnexionForm />
        </Suspense>
      </div>
    </div>
  );
}
