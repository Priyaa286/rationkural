import React, { createContext, useContext, useState } from "react";

type Lang = "ta" | "en";

interface LanguageContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (ta: string, en: string) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "ta",
  setLang: () => {},
  t: (ta) => ta,
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Lang>("ta");
  const t = (ta: string, en: string) => (lang === "ta" ? ta : en);
  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
