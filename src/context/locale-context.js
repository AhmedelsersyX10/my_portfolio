import { createContext } from "react";

export const LocaleContext = createContext({
  locale: "ar",
  isRtl: true,
  toggleLocale: () => {},
  setLocale: () => {},
});
