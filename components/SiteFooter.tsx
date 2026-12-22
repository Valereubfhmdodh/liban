import Link from "next/link";
import { Car, Mail, MapPin, Phone } from "lucide-react";
import type { SiteContentData } from "@/lib/types";
import { useLocale } from "@/lib/locale-context";

interface SiteFooterProps {
  content: SiteContentData;
}

export function SiteFooter({ content }: SiteFooterProps) {
  const { t } = useLocale();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {/* Présentation */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5 text-white">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white">
                <Car className="h-5 w-5" />
              </span>
              <span className="text-lg font-bold tracking-tight">
                {content.companyName}
              </span>
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-400">
              {t(content.tagline)}
            </p>
            <p className="mt-4 text-xs leading-relaxed text-slate-500">
              {t(content.legalCompanyInfo)}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              {t("Navigation")}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  {t("Accueil")}
                </Link>
              </li>
              <li>
                <Link href="/a-propos" className="hover:text-white transition-colors">
                  {t("À propos")}
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  {t("Nos services")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Informations */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              {t("Informations")}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/conditions" className="hover:text-white transition-colors">
                  {t("Conditions d'utilisation")}
                </Link>
              </li>
              <li>
                <Link
                  href="/conditions#confidentialite"
                  className="hover:text-white transition-colors"
                >
                  {t("Politique de confidentialité")}
                </Link>
              </li>
              <li>
                <Link
                  href="/conditions#mentions-legales"
                  className="hover:text-white transition-colors"
                >
                  {t("Mentions légales")}
                </Link>
              </li>
              <li>
                <Link href="/inscription" className="hover:text-white transition-colors">
                  {t("Créer un compte")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Réseaux */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              {t("Contact & Réseaux")}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                <span>{content.contactPhone}</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                <span>{content.contactEmail}</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                <span>{content.contactAddress}</span>
              </li>
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              {content.socialFacebook && (
                <a
                  href={content.socialFacebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1 text-xs font-medium text-slate-300 hover:border-slate-700 hover:text-white"
                >
                  Facebook
                </a>
              )}
              {content.socialInstagram && (
                <a
                  href={content.socialInstagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1 text-xs font-medium text-slate-300 hover:border-slate-700 hover:text-white"
                >
                  Instagram
                </a>
              )}
              {content.socialWhatsapp && (
                <a
                  href={content.socialWhatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1 text-xs font-medium text-emerald-400 hover:border-emerald-800 hover:text-emerald-300"
                >
                  WhatsApp
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © {year} {content.companyName}. {t("Tous droits réservés.")}
          </p>
          <p>{t(content.contactHours)}</p>
        </div>
      </div>
    </footer>
  );
}
