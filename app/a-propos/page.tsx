import Link from "next/link";
import { Award, CheckCircle2, Compass, HeartHandshake, Target, Users } from "lucide-react";
import { PublicChrome } from "@/components/PublicChrome";
import { translate } from "@/lib/i18n";

const TEAM = [
  {
    name: "Nadia Cherif",
    role: "Directrice des Opérations",
    bio: "12 ans d'expérience dans la gestion administrative des titres de conduite et le suivi réglementaire.",
  },
  {
    name: "Julien Moreau",
    role: "Responsable Accompagnement Candidats",
    bio: "Supervise les conseillers et veille à la fluidité des échanges multiformats avec chaque utilisateur.",
  },
  {
    name: "Inès Haddad",
    role: "Experte Conformité & Dossiers Internationaux",
    bio: "Spécialisée dans l'échange de permis étrangers, les duplicatas et la conformité documentaire.",
  },
];

export default function AboutPage() {
  return (
    <PublicChrome>
      {(content, locale) => (
        <>
          <section className="border-b border-slate-200 bg-white py-14 sm:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                  {translate(locale, "À propos de")} {content.companyName}
                </span>
                <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                  {translate(locale, "Une équipe engagée pour simplifier l'accès au permis de conduire")}
                </h1>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  {translate(locale, content.aboutHistory)}
                </p>
              </div>
            </div>
          </section>

          <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Target className="h-5 w-5" />
                </span>
                <h2 className="mt-4 text-xl font-bold text-slate-900">{translate(locale, "Notre mission")}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {translate(locale, content.aboutMission)}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <Compass className="h-5 w-5" />
                </span>
                <h2 className="mt-4 text-xl font-bold text-slate-900">{translate(locale, "Notre vision")}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {translate(locale, content.aboutVision)}
                </p>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm lg:col-span-7">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <Award className="h-5 w-5" />
                  </span>
                  <h2 className="text-xl font-bold text-slate-900">
                    {translate(locale, "Nos objectifs & valeurs")}
                  </h2>
                </div>
                <ul className="mt-5 space-y-3">
                  {content.aboutValues.map((val) => (
                    <li
                      key={val}
                      className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{translate(locale, val)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-blue-200 bg-blue-950 p-7 text-white lg:col-span-5">
                <div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/20 text-blue-300">
                    <HeartHandshake className="h-5 w-5" />
                  </span>
                  <h2 className="mt-4 text-xl font-bold">
                    {translate(locale, "Notre engagement envers nos clients")}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {translate(locale, content.aboutCommitment)}
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/inscription"
                    className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-500"
                  >
                    {translate(locale, "Créer mon espace")}
                  </Link>
                  <Link
                    href="/connexion"
                    className="rounded-xl border border-white/20 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
                  >
                    {translate(locale, "Se connecter")}
                  </Link>
                </div>
              </div>
            </div>

            {/* Équipe */}
            <div className="mt-14">
              <div className="flex items-center gap-2.5">
                <Users className="h-5 w-5 text-blue-600" />
                <h2 className="text-2xl font-bold text-slate-900">
                  {translate(locale, "L'équipe d'accompagnement")}
                </h2>
              </div>
              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
                {TEAM.map((member) => (
                  <div
                    key={member.name}
                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-base font-bold text-white">
                      {member.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <h3 className="mt-4 text-base font-bold text-slate-900">
                      {member.name}
                    </h3>
                    <p className="text-xs font-semibold text-blue-600">
                      {translate(locale, member.role)}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {translate(locale, member.bio)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}
    </PublicChrome>
  );
}
