import { Lock, MessageSquareWarning, Scale, ShieldCheck } from "lucide-react";
import { PublicChrome } from "@/components/PublicChrome";

export default function ConditionsPage() {
  return (
    <PublicChrome>
      {(content) => (
        <>
          <section className="border-b border-slate-200 bg-white py-14">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                Cadre légal & confidentialité
              </span>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Conditions d&apos;utilisation & Politique de confidentialité
              </h1>
              <p className="mt-3 text-sm text-slate-500">
                Dernière mise à jour : {new Date().getFullYear()} — Plateforme {content.companyName}
              </p>
            </div>
          </section>

          <section className="mx-auto max-w-4xl space-y-6 px-4 py-12 sm:px-6 lg:px-8">
            <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex items-center gap-3">
                <Scale className="h-5 w-5 text-blue-600" />
                <h2 className="text-xl font-bold text-slate-900">
                  1. Conditions générales d&apos;utilisation (CGU)
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                L&apos;accès à la plateforme {content.companyName} et la création d&apos;un espace personnel impliquent l&apos;acceptation pleine et entière des présentes conditions générales. La plateforme a pour objet l&apos;accompagnement administratif des candidats dans la constitution, le suivi et la gestion de leurs demandes de permis de conduire.
              </p>
            </article>

            <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 text-blue-600" />
                <h2 className="text-xl font-bold text-slate-900">
                  2. Responsabilités des utilisateurs
                </h2>
              </div>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-600">
                <li>
                  Fournir des informations exactes, à jour et véridiques lors de l&apos;inscription et du dépôt de dossier.
                </li>
                <li>
                  Conserver la confidentialité de ses identifiants de connexion et signaler immédiatement toute utilisation non autorisée.
                </li>
                <li>
                  Transmettre uniquement des documents officiels, lisibles et authentiques. Tout document falsifié entraîne la suspension immédiate du compte.
                </li>
              </ul>
            </article>

            <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex items-center gap-3">
                <MessageSquareWarning className="h-5 w-5 text-blue-600" />
                <h2 className="text-xl font-bold text-slate-900">
                  3. Règles d&apos;utilisation de la messagerie (écrit, audio, photo)
                </h2>
              </div>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-600">
                <li>
                  La messagerie intégrée est strictement dédiée aux échanges professionnels entre le titulaire du compte et l&apos;administration.
                </li>
                <li>
                  Les photos envoyées (maximum 5 Mo, formats JPG/PNG/WebP/GIF) et les messages vocaux (maximum 10 Mo) doivent rester pertinents vis-à-vis de la démarche de permis.
                </li>
                <li>
                  Tout propos injurieux, contenu illicite ou fichier malveillant est interdit et expose l&apos;utilisateur à la suspension ou suppression de son compte.
                </li>
              </ul>
            </article>

            <article
              id="confidentialite"
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
            >
              <div className="flex items-center gap-3">
                <Lock className="h-5 w-5 text-blue-600" />
                <h2 className="text-xl font-bold text-slate-900">
                  4. Politique de confidentialité & Données personnelles
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Les données collectées (nom, prénom, e-mail, téléphone, messages, fichiers audio, photos de pièces justificatives et dossiers de permis) sont traitées exclusivement pour le suivi administratif de votre demande et la communication avec nos conseillers.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Les mots de passe sont protégés par hachage cryptographique sécurisé (scrypt) et les fichiers déposés dans la messagerie sont stockés dans un espace privé accessible uniquement au titulaire de la conversation et aux administrateurs habilités. Conformément à la réglementation en vigueur, vous disposez d&apos;un droit d&apos;accès, de rectification et de suppression en contactant{" "}
                <span className="font-medium text-slate-900">{content.contactEmail}</span>.
              </p>
            </article>

            <article
              id="mentions-legales"
              className="rounded-2xl border border-slate-200 bg-slate-900 p-6 text-slate-200 sm:p-8"
            >
              <h2 className="text-lg font-bold text-white">5. Mentions légales</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                {content.legalCompanyInfo}
              </p>
              <p className="mt-2 text-xs text-slate-400">
                Contact : {content.contactEmail} · {content.contactPhone} · {content.contactAddress}
              </p>
            </article>
          </section>
        </>
      )}
    </PublicChrome>
  );
}
