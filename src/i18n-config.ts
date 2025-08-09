export const i18n = {
  defaultLocale: "fr",
  locales: ["en", "fr", "ar"],
  prefixDefault: false, 
  localeDetector: false
} as const;

export type Locale = (typeof i18n)["locales"][number];