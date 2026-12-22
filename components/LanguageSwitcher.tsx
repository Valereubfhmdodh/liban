"use client";

import { useLocale } from "@/lib/locale-context";
import { isLocalePreference } from "@/lib/i18n";

const OPTIONS = [
  ["auto", "Automatique (navigateur)"],
  ["fr", "Français"],
  ["nl", "Néerlandais"],
  ["da", "Danois"],
  ["de", "Allemand"],
] as const;

export function LanguageSwitcher() {
  const { preference, setPreference, t } = useLocale();

  return (
    <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
      <span className="sr-only">{t("Langue")}</span>
      <select
        aria-label={t("Langue")}
        value={preference}
        onChange={(event) => {
          const value = event.currentTarget.value;
          if (isLocalePreference(value)) setPreference(value);
        }}
        className="max-w-20 rounded-lg border border-slate-200 bg-white px-1.5 py-2 text-[11px] text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15 sm:max-w-36 sm:px-2 sm:text-xs"
      >
        {OPTIONS.map(([value, label]) => (
          <option key={value} value={value}>
            {t(label)}
          </option>
        ))}
      </select>
    </label>
  );
}
