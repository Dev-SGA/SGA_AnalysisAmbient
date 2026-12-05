"use client";

import { useRouter } from "next/navigation";
import { LANGS, LANG_COOKIE } from "@/lib/i18n";
import { useLang } from "@/components/LangProvider";

export function LangSwitch() {
  const { lang, t } = useLang();
  const router = useRouter();

  const choose = (value: string) => {
    document.cookie = `${LANG_COOKIE}=${value}; path=/; max-age=31536000; samesite=lax`;
    router.refresh();
  };

  return (
    <div className="topbar-lang" role="group" aria-label={t("shell.language")}>
      {LANGS.map((l) => (
        <button key={l} type="button" aria-pressed={l === lang} className={l === lang ? "active" : ""} onClick={() => choose(l)}>
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
