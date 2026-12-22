"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import {
  detectLocale,
  type Locale,
  type LocalePreference,
  translate,
} from "./i18n";

interface LocaleContextValue {
  locale: Locale;
  preference: LocalePreference;
  setPreference: (preference: LocalePreference) => void;
  t: (text: string) => string;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({
  children,
  initialLocale,
  initialPreference,
  acceptLanguage,
}: {
  children: React.ReactNode;
  initialLocale: Locale;
  initialPreference: LocalePreference;
  acceptLanguage: string | null;
}) {
  const router = useRouter();
  const [locale, setLocale] = useState(initialLocale);
  const [preference, setPreferenceState] = useState(initialPreference);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setPreference = useCallback(
    (nextPreference: LocalePreference) => {
      const nextLocale =
        nextPreference === "auto"
          ? detectLocale(acceptLanguage)
          : nextPreference;
      document.cookie = [
        `site_locale=${nextPreference}`,
        "Path=/",
        "Max-Age=31536000",
        "SameSite=Lax",
        ...(window.location.protocol === "https:" ? ["Secure"] : []),
      ].join("; ");
      setPreferenceState(nextPreference);
      setLocale(nextLocale);
      router.refresh();
    },
    [acceptLanguage, router]
  );

  const value = useMemo(
    () => ({
      locale,
      preference,
      setPreference,
      t: (text: string) => translate(locale, text),
    }),
    [locale, preference, setPreference]
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error("useLocale must be used within a LocaleProvider.");
  }
  return context;
}
