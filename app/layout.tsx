import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { connection } from "next/server";
import { headers } from "next/headers";
import { LocaleProvider } from "@/lib/locale-context";
import { getLocaleSettings } from "@/lib/locale-server";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PermisPro — Accompagnement & Gestion de Permis de Conduire",
  description:
    "Plateforme professionnelle d'accompagnement, de suivi de dossier et de messagerie instantanée pour l'obtention de votre permis de conduire.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  await connection();
  const [{ locale, preference }, requestHeaders] = await Promise.all([
    getLocaleSettings(),
    headers(),
  ]);

  return (
    <html
      lang={locale}
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900">
        <LocaleProvider
          initialLocale={locale}
          initialPreference={preference}
          acceptLanguage={requestHeaders.get("accept-language")}
        >
          {children}
        </LocaleProvider>
      </body>
    </html>
  );
}
