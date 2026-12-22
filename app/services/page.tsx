import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, MessageSquare, Shield } from "lucide-react";
import { PublicChrome } from "@/components/PublicChrome";
import { translate } from "@/lib/i18n";

export default function ServicesPage() {
  return (
    <PublicChrome>
      {(content, locale) => (
        <>
          <section className="border-b border-slate-200 bg-white py-14 sm:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                {translate(locale, "Nos services")}
              </span>
              <h1 className="mt-2 max-w-3xl text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                {translate(locale, "Des solutions complètes pour chaque démarche de permis de conduire")}
              </h1>
              <p className="mt-4 max-w-2xl text-base text-slate-600">
                {translate(locale, "Chaque service inclut un dossier personnel dédié, le contrôle de vos pièces justificatives et une ligne directe avec l'administration.")}
              </p>
            </div>
          </section>

          <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {content.services.map((service) => (
                <div
                  key={service.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                        {translate(locale, service.badge)}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                        <Clock className="h-3.5 w-3.5" />
                        {translate(locale, service.duration)}
                      </span>
                    </div>
                    <h2 className="mt-4 text-xl font-bold text-slate-900">
                      {translate(locale, service.title)}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {translate(locale, service.description)}
                    </p>
                    <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5">
                      {service.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-center gap-2.5 text-sm text-slate-700"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                          <span>{translate(locale, feat)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-5">
                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                      <MessageSquare className="h-3.5 w-3.5 text-blue-600" />
                      {translate(locale, "Messagerie texte, vocale & photo incluse")}
                    </span>
                    <Link
                      href="/inscription"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                    >
                      {translate(locale, "Commencer")}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-900 p-7 text-white sm:flex sm:items-center sm:justify-between">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
                  <Shield className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg font-bold">
                    {translate(locale, "Besoin d'un avis avant de déposer votre dossier ?")}
                  </h3>
                  <p className="mt-1 text-sm text-slate-300">
                    {translate(locale, "Ouvrez votre compte pour suivre votre dossier et échanger directement avec notre équipe.")}
                  </p>
                </div>
              </div>
              <Link
                href="/inscription"
                className="mt-4 inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-100 sm:mt-0"
              >
                {translate(locale, "Créer mon espace")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </section>
        </>
      )}
    </PublicChrome>
  );
}
