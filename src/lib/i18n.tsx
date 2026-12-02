import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "ps" | "fa";
type Ctx = { lang: Lang; setLang: (l: Lang) => void; rtl: boolean };
const LangCtx = createContext<Ctx>({ lang: "en", setLang: () => {}, rtl: false });

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  useEffect(() => {
    const saved = localStorage.getItem("bawar-lang");
    if (saved === "ps" || saved === "fa" || saved === "en") setLang(saved);
  }, []);
  useEffect(() => {
    localStorage.setItem("bawar-lang", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "en" ? "ltr" : "rtl";
  }, [lang]);
  return <LangCtx.Provider value={{ lang, setLang, rtl: lang !== "en" }}>{children}</LangCtx.Provider>;
}

export function useLang() {
  const ctx = useContext(LangCtx);
  const tr = (en: string, ps: string, fa: string) => (ctx.lang === "ps" ? ps : ctx.lang === "fa" ? fa : en);
  return { ...ctx, tr };
}
