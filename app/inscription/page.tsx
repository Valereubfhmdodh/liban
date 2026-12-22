"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Car, CheckCircle2, Lock, Mail, Phone, User } from "lucide-react";
import { PasswordInput } from "@/components/PasswordInput";
import { useLocale } from "@/lib/locale-context";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

export default function InscriptionPage() {
  const { t } = useLocale();
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmationRequired, setConfirmationRequired] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          password,
          confirmPassword,
          acceptTerms,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(t(data.error ?? "Erreur lors de l'inscription."));
        setLoading(false);
        return;
      }

      if (data.requiresEmailConfirmation) {
        setConfirmationRequired(true);
        setLoading(false);
        return;
      }

      router.push("/completer-profil");
      router.refresh();
    } catch {
      setError(t("Erreur réseau. Veuillez réessayer."));
      setLoading(false);
    }
  }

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
          {t("Créer votre espace personnel")}
        </h1>
        <p className="mt-2 text-center text-sm text-slate-600">
          {t("Déposez votre dossier de permis et échangez en direct avec nos conseillers.")}
        </p>
      </div>

      <div className="mx-auto mt-8 w-full max-w-md">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          {error && (
            <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          {confirmationRequired ? (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
              {t("Votre compte est créé. Consultez votre boîte e-mail et confirmez votre adresse avant de vous connecter.")}
            </div>
          ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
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
                  placeholder="Sarah Martin"
                  className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-11 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15"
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
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nom@exemple.fr"
                  className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-11 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15"
                />
              </div>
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
                  placeholder="+33 6 12 34 56 78"
                  className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                {t("Mot de passe (8 caractères min.)")}
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                <PasswordInput
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                {t("Confirmer le mot de passe")}
              </label>
              <div className="relative">
                <CheckCircle2 className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                <PasswordInput
                  required
                  minLength={8}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15"
                />
              </div>
            </div>

            <label className="flex items-start gap-2.5 pt-1 text-xs leading-relaxed text-slate-600">
              <input
                type="checkbox"
                checked={acceptTerms}
                onChange={(e) => setAcceptTerms(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
              <span>
                {t("J'accepte les")}{" "}
                <Link
                  href="/conditions"
                  className="font-semibold text-blue-600 hover:underline"
                >
                  {t("conditions d'utilisation")}
                </Link>{" "}
                {t("et la")}{" "}
                <Link
                  href="/conditions#confidentialite"
                  className="font-semibold text-blue-600 hover:underline"
                >
                  {t("politique de confidentialité")}
                </Link>
                .
              </span>
            </label>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-60"
            >
              {loading ? t("Création du compte...") : t("Créer mon compte")}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
          )}

          <p className="mt-6 text-center text-sm text-slate-600">
            {t("Déjà inscrit ?")}{" "}
            <Link href="/connexion" className="font-semibold text-blue-600 hover:underline">
              {t("Se connecter")}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
