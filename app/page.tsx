import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  MessageSquare,
  Mic,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { PublicChrome } from "@/components/PublicChrome";
import { translate } from "@/lib/i18n";

const ADVANTAGES = [
  {
    icon: MessageSquare,
    title: "Messagerie instantanée directe",
    description:
      "Dialoguez en temps réel avec nos conseillers sans attente téléphonique interminable.",
  },
  {
    icon: Mic,
    title: "Messages vocaux & photos",
    description:
      "Enregistrez un audio pour poser votre question ou envoyez vos justificatifs en photo en un clic.",
  },
  {
    icon: FileCheck2,
    title: "Suivi transparent en 5 étapes",
    description:
      "Consultez à tout moment l'avancement exact de votre dossier et les observations de l'équipe.",
  },
  {
    icon: ShieldCheck,
    title: "Espace personnel sécurisé",
    description:
      "Vos données personnelles, documents et conversations sont protégés et strictement privés.",
  },
];

const STEPS = [
  { num: "01", title: "Demande reçue", desc: "Enregistrement instantané" },
  { num: "02", title: "En traitement", desc: "Vérification par un conseiller" },
  { num: "03", title: "Pièces & échanges", desc: "Envoi photo/vocal sécurisé" },
  { num: "04", title: "Démarche en cours", desc: "Transmission officielle" },
  { num: "05", title: "Dossier terminé", desc: "Validation finale" },
];

export default function HomePage() {
  return (
    <PublicChrome>
      {(content, locale) => (
        <>
          {/* Hero Section */}
          <section className="relative overflow-hidden border-b border-slate-200/70 bg-gradient-to-b from-slate-950 via-slate-900 to-blue-950 text-white">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.28),transparent_48%)]" />
            <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3.5 py-1.5 text-xs font-semibold text-blue-200">
                  <Sparkles className="h-3.5 w-3.5" />
                  {translate(locale, "Plateforme d'accompagnement permis de conduire")}
                </span>
                <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
                  {translate(locale, content.heroTitle)}
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                  {translate(locale, content.heroSubtitle)}
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Link
                    href="/inscription"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500"
                  >
                    {translate(locale, content.heroCtaPrimary)}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/services"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800/70 px-6 py-3.5 text-sm font-semibold text-slate-100 transition hover:bg-slate-800"
                  >
                    {translate(locale, content.heroCtaSecondary)}
                  </Link>
                </div>

                <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-6 sm:max-w-lg">
                  <div>
                    <p className="text-2xl font-bold text-white">48h</p>
                    <p className="text-xs text-slate-400">{translate(locale, "Vérification initiale")}</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">{translate(locale, "3 formats")}</p>
                    <p className="text-xs text-slate-400">{translate(locale, "Écrit, vocal & photo")}</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">100%</p>
                    <p className="text-xs text-slate-400">{translate(locale, "Suivi en ligne")}</p>
                  </div>
                </div>
              </div>

              {/* Photo professionnelle */}
              <div className="lg:col-span-5">
                <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-slate-800 shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1400&q=88"
                    alt={translate(locale, "Conductrice au volant durant une formation professionnelle")}
                    className="h-[420px] w-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/20 bg-slate-950/75 px-5 py-4 backdrop-blur-md">
                    <p className="text-xs font-semibold uppercase tracking-wider text-blue-300">
                      {translate(locale, "Accompagnement personnalisé")}
                    </p>
                    <p className="mt-1 text-base font-bold text-white">
                      {translate(locale, "Une équipe à vos côtés à chaque étape")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Services Section */}
          <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                  {translate(locale, "Nos prestations")}
                </span>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  {translate(locale, "Un accompagnement adapté à chaque catégorie de permis")}
                </h2>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                {translate(locale, "Voir tous les services")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {content.services.map((service) => (
                <div
                  key={service.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                        {translate(locale, service.badge)}
                      </span>
                      <span className="text-xs font-medium text-slate-500">
                        {translate(locale, service.duration)}
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-slate-900">
                      {translate(locale, service.title)}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {translate(locale, service.description)}
                    </p>
                    <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                      {service.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-xs text-slate-600"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                          <span>{translate(locale, feat)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    href="/inscription"
                    className="mt-6 inline-flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-800 transition hover:border-blue-600 hover:bg-blue-600 hover:text-white"
                  >
                    {translate(locale, "Démarrer cette démarche")}
                  </Link>
                </div>
              ))}
            </div>
          </section>

          {/* Avantages */}
          <section className="border-y border-slate-200 bg-white py-16 lg:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="mx-auto max-w-2xl text-center">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                  {translate(locale, "Pourquoi choisir")} {content.companyName}
                </span>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  {translate(locale, "Une plateforme pensée pour la rapidité et la sérénité")}
                </h2>
                <p className="mt-3 text-sm text-slate-600 sm:text-base">
                  {translate(locale, "Fini les démarches confuses : centralisez vos documents, échanges et alertes au même endroit.")}
                </p>
              </div>

              <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {ADVANTAGES.map((adv) => {
                  const Icon = adv.icon;
                  return (
                    <div
                      key={adv.title}
                      className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-6"
                    >
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="mt-4 text-base font-bold text-slate-900">
                        {translate(locale, adv.title)}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {translate(locale, adv.description)}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* 5-step process bar */}
              <div className="mt-14 rounded-2xl border border-slate-200 bg-slate-900 p-6 text-white sm:p-8">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="text-lg font-bold">
                      {translate(locale, "Suivi de dossier structuré en 5 étapes claires")}
                    </h3>
                    <p className="text-sm text-slate-400">
                      {translate(locale, "Vous recevez une notification à chaque évolution de votre demande.")}
                    </p>
                  </div>
                  <Link
                    href="/inscription"
                    className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-400 hover:text-blue-300 sm:mt-0"
                  >
                    {translate(locale, "Ouvrir mon dossier")}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-5">
                  {STEPS.map((st) => (
                    <div
                      key={st.num}
                      className="rounded-xl border border-white/10 bg-white/5 p-4"
                    >
                      <span className="font-mono text-xs font-bold text-blue-400">
                        {st.num}
                      </span>
                      <p className="mt-1 text-sm font-semibold text-white">
                        {translate(locale, st.title)}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">{translate(locale, st.desc)}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Témoignages */}
          {content.testimonials.length > 0 && (
            <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
              <div className="mx-auto max-w-2xl text-center">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                  {translate(locale, "Témoignages clients")}
                </span>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  {translate(locale, "Ils ont obtenu leur dossier en toute confiance")}
                </h2>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
                {content.testimonials.map((t) => (
                  <div
                    key={t.id}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                  >
                    <div>
                      <div className="flex items-center gap-1 text-amber-400">
                        {Array.from({ length: t.rating }).map((_, idx) => (
                          <Star key={idx} className="h-4 w-4 fill-current" />
                        ))}
                      </div>
                      <p className="mt-4 text-sm leading-relaxed text-slate-700">
                        &laquo; {translate(locale, t.quote)} &raquo;
                      </p>
                    </div>
                    <div className="mt-6 border-t border-slate-100 pt-4">
                      <p className="text-sm font-bold text-slate-900">{t.author}</p>
                      <p className="text-xs text-slate-500">{translate(locale, t.role)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* CTA Final */}
          <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
            <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-blue-600 px-6 py-10 text-white shadow-xl sm:flex-row sm:items-center sm:px-12">
              <div className="max-w-xl">
                <h2 className="text-2xl font-bold sm:text-3xl">
                  {translate(locale, "Prêt à lancer votre démarche de permis ?")}
                </h2>
                <p className="mt-2 text-sm text-blue-100 sm:text-base">
                  {translate(locale, "Créez votre compte en moins d'une minute et échangez immédiatement avec notre administration.")}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/inscription"
                  className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-blue-700 shadow-sm transition hover:bg-blue-50"
                >
                  {translate(locale, "Créer mon compte")}
                </Link>
                <Link
                  href="/connexion"
                  className="rounded-xl border border-blue-400 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  {translate(locale, "Se connecter")}
                </Link>
              </div>
            </div>
          </section>
        </>
      )}
    </PublicChrome>
  );
}
