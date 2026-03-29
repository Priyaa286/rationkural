import { useLanguage } from "@/contexts/LanguageContext";

export const LanguageToggle = () => {
  const { lang, setLang } = useLanguage();
  return (
    <button
      onClick={() => setLang(lang === "ta" ? "en" : "ta")}
      className="rounded-full border border-primary-foreground/30 bg-primary-foreground/10 px-3 py-1 text-xs font-semibold text-primary-foreground transition hover:bg-primary-foreground/20"
    >
      {lang === "ta" ? "EN" : "தமிழ்"}
    </button>
  );
};
