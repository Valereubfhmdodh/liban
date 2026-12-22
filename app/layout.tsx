import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { Suspense } from "react";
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

async function RequestLocaleProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [{ locale, preference }, requestHeaders] = await Promise.all([
    getLocaleSettings(),
    headers(),
  ]);

  return (
    <LocaleProvider
      initialLocale={locale}
      initialPreference={preference}
      acceptLanguage={requestHeaders.get("accept-language")}
    >
      {children}
    </LocaleProvider>
  );
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900">
        <Suspense fallback={null}>
          <RequestLocaleProvider>{children}</RequestLocaleProvider>
        </Suspense>
      </body>
    </html>
  );
}
