import { useEffect, useState } from "react";
import { LocaleContext } from "./locale-context";

const STORAGE_KEY = "ae_portfolio_locale";

export function LocaleProvider({ children }) {
  const [locale, setLocale] = useState(() => {
    try {
      const requested = new URLSearchParams(location.search).get("lang");
      if (requested === "ar" || requested === "en") return requested;
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "ar") return saved;
    } catch {
      // Ignore storage failures
    }
    return "ar";
  });

  useEffect(() => {
    const root = document.documentElement;
    const isRtl = locale === "ar";
    root.lang = locale;
    root.dir = isRtl ? "rtl" : "ltr";
    document.title = isRtl
      ? "أحمد السرسى | مهندس تطبيقات ومنتجات Flutter"
      : "Ahmed Elsersy | Flutter Mobile Product Engineer";
    try {
      localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      // Ignore storage failures
    }
  }, [locale]);

  const toggleLocale = () => setLocale((prev) => (prev === "ar" ? "en" : "ar"));

  return (
    <LocaleContext.Provider
      value={{
        locale,
        isRtl: locale === "ar",
        toggleLocale,
        setLocale,
      }}
    >
      {children}
    </LocaleContext.Provider>
  );
}

