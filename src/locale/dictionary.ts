// import 'server-only';
import type { Locale } from "./i18n-config";

// We enumerate all dictionaries here for better linting and typescript support
// We also get the default import for cleaner types
const dictionaries = {
  en: () => import("./translations/en.json").then((module) => module.default),
};

const loadDictionary = async (locale: Locale) => dictionaries[locale]();
const getDictionary = async (locale: Locale) => {
  const english = await loadDictionary("en");
  const dictionary = await loadDictionary(locale);
  return { ...english, ...dictionary };
};

export default getDictionary;

export type Dictionary = Awaited<ReturnType<typeof getDictionary>>;
