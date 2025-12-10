import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

// الترجمات (لو الكورس عايز بس عربي وإنجليزي)
const resources = {
  en: {
    translation: {
      egypt: "Egypt",
      loading: "Loading weather...",
      min_temp: "Min",
      max_temp: "Max",
      language: "العربية",
    },
  },
  ar: {
    translation: {
      egypt: "مصر",
      loading: "جاري تحميل الطقس...",
      min_temp: "الدنيا",
      max_temp: "العليا",
      language: "English",
    },
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "en",
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
