import { Icon } from "@/components/Icon";
import { t } from "@/lib/i18n";
import { getLang } from "@/lib/lang-server";
import { legacyLoginEnabled } from "@/lib/users";

type LoginPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const error = params.error === "1";
  const next = typeof params.next === "string" ? params.next : "/";
  const lang = await getLang();

  return (
    <main className="login-page">
      <section className="login-panel">
        <div className="login-brand-block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/sga-vertical-white.png" alt="SGA Performance" className="login-logo" />
          <p className="login-slogan">Greatness can be achieved</p>
        </div>

        <form className="login-form" action="/api/login" method="post">
          <p className="eyebrow">{t("login.eyebrow", lang)}</p>
          <h1>{t("login.title", lang)}</h1>
          <p className="login-sub">{t("login.sub", lang)}</p>
          <input type="hidden" name="next" value={next} />
          <label>
            <span>{t("login.user", lang)}</span>
            <input name="username" type="text" autoComplete="username" required />
          </label>
          <label>
            <span>{t("login.password", lang)}</span>
            <input name="password" type="password" autoComplete="current-password" required />
          </label>
          {error ? <p className="login-error">{t("login.error", lang)}</p> : null}
          <button type="submit"><Icon name="lock" size={17} /> {t("login.button", lang)}</button>
          {legacyLoginEnabled() ? <p className="login-hint">{t("login.hint", lang)} <strong>sga</strong> / <strong>analysis</strong></p> : null}
        </form>
      </section>
    </main>
  );
}
