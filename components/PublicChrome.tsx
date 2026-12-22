import { connection } from "next/server";
import { Suspense } from "react";
import { getSiteContent } from "@/lib/db";
import { getLocaleSettings } from "@/lib/locale-server";
import type { Locale } from "@/lib/i18n";
import type { SiteContentData } from "@/lib/types";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

async function PublicChromeInner({
  children,
}: {
  children: (content: SiteContentData, locale: Locale) => React.ReactNode;
}) {
  await connection();
  const [content, { locale }] = await Promise.all([
    getSiteContent(),
    getLocaleSettings(),
  ]);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <SiteHeader companyName={content.companyName} />
      <main className="flex-1">{children(content, locale)}</main>
      <SiteFooter content={content} />
    </div>
  );
}

export function PublicChrome({
  children,
}: {
  children: (content: SiteContentData, locale: Locale) => React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen flex-col bg-slate-50">
          <div className="h-16 border-b border-slate-200 bg-white" />
          <div className="mx-auto w-full max-w-7xl flex-1 px-4 py-16 sm:px-6 lg:px-8">
            <div className="h-64 animate-pulse rounded-3xl bg-slate-200/70" />
          </div>
        </div>
      }
    >
      <PublicChromeInner>{children}</PublicChromeInner>
    </Suspense>
  );
}
