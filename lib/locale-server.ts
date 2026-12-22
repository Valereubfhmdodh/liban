import { cookies, headers } from "next/headers";
import {
  detectLocale,
  isLocalePreference,
  type Locale,
  type LocalePreference,
} from "./i18n";

const LOCALE_COOKIE = "site_locale";

export async function getLocaleSettings(): Promise<{
  locale: Locale;
  preference: LocalePreference;
}> {
  const [cookieStore, headerStore] = await Promise.all([cookies(), headers()]);
  const savedPreference = cookieStore.get(LOCALE_COOKIE)?.value;
  const preference: LocalePreference =
    !isLocalePreference(savedPreference)
      ? "auto"
      : savedPreference;

  return {
    locale:
      preference === "auto"
        ? detectLocale(headerStore.get("accept-language"))
        : preference,
    preference,
  };
}
