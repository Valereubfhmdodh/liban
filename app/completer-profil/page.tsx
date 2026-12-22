"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Camera, Car, LogOut, Upload } from "lucide-react";
import { useLocale } from "@/lib/locale-context";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

export default function CompleterProfilPage() {
  const { t } = useLocale();
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [userName, setUserName] = useState<string>("");
  const [checking, setChecking] = useState(true);
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/auth/me", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : { user: null }))
      .then((data) => {
        if (!data.user) {
          router.replace("/connexion");
          return;
        }
        if (data.user.avatarUrl || data.user.role === "ADMIN") {
          router.replace(data.user.role === "ADMIN" ? "/admin" : "/dashboard");
          return;
        }
        setUserName(data.user.fullName);
        setChecking(false);
      })
      .catch(() => {
        router.replace("/connexion");
      });
  }, [router]);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    setError(null);
    const selected = e.target.files?.[0];
    if (!selected) return;
    if (selected.size > 5 * 1024 * 1024) {
      setError(t("La photo ne doit pas dépasser 5 Mo."));
      return;
    }
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFile(selected);
    setPreviewUrl(URL.createObjectURL(selected));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!file) {
      setError(t("Veuillez choisir une photo de profil pour continuer."));
      return;
    }
    setError(null);
    setUploading(true);

    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/profile/avatar", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(t(data.error ?? "Échec de l'envoi de la photo."));
        setUploading(false);
        return;
      }
      router.push("/dashboard");
      router.refresh();
    } catch {
      setError(t("Erreur réseau. Veuillez réessayer."));
      setUploading(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/connexion");
  }

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm text-slate-500">
        {t("Vérification de votre compte...")}
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col justify-center bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-md">
        <div className="mb-3 flex justify-end">
          <LanguageSwitcher />
        </div>
        <div className="mx-auto flex w-fit items-center gap-2.5 text-slate-900">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
            <Car className="h-5 w-5" />
          </span>
          <span className="text-xl font-bold tracking-tight">PermisPro</span>
        </div>

        <h1 className="mt-6 text-center text-2xl font-extrabold tracking-tight text-slate-900">
          {t("Ajoutez votre photo de profil")}
        </h1>
        <p className="mt-2 text-center text-sm text-slate-600">
          {t("Bonjour")} <span className="font-semibold text-slate-900">{userName}</span> !
          {t("Cette étape obligatoire permet à l'administration de vous reconnaître facilement dans la messagerie et vos dossiers.")}
        </p>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          {error && (
            <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex flex-col items-center">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="group relative flex h-36 w-36 items-center justify-center overflow-hidden rounded-full border-2 border-dashed border-blue-300 bg-blue-50/50 transition hover:border-blue-500 hover:bg-blue-50"
              >
                {previewUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={previewUrl}
                    alt={t("Aperçu photo de profil")}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2 text-blue-600">
                    <Camera className="h-8 w-8" />
                    <span className="text-xs font-semibold">{t("Choisir une photo")}</span>
                  </div>
                )}
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={handleFileChange}
                className="hidden"
              />

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="mt-4 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <Upload className="h-4 w-4 text-blue-600" />
                {file ? t("Changer de photo") : t("Importer depuis l'appareil")}
              </button>
              <p className="mt-2 text-[11px] text-slate-400">
                {t("Formats acceptés : JPG, PNG, WebP (5 Mo maximum)")}
              </p>
            </div>

            <button
              type="submit"
              disabled={uploading || !file}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-50"
            >
              {uploading
                ? t("Enregistrement...")
                : t("Valider et accéder à mon espace")}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="mt-5 border-t border-slate-100 pt-4 text-center">
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-800"
            >
              <LogOut className="h-3.5 w-3.5" />
              {t("Se déconnecter")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
