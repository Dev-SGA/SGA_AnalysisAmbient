"use client";

import { createContext, useContext } from "react";
import { t as translate, type Lang, type TKey } from "@/lib/i18n";

const LangContext = createContext<Lang>("en");

export function LangProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

export function useLang() {
  const lang = useContext(LangContext);
  return { lang, t: (key: TKey) => translate(key, lang) };
}
