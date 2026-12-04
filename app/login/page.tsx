import { Icon } from "@/components/Icon";

type LoginPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const error = params.error === "1";
  const next = typeof params.next === "string" ? params.next : "/";

  return (
    <main className="login-page">
      <section className="login-panel">
        <div className="login-brand-block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/sga-vertical-white.png" alt="SGA Performance" className="login-logo" />
          <p className="login-slogan">Greatness can be achieved</p>
        </div>

        <form className="login-form" action="/api/login" method="post">
          <p className="eyebrow">Analysis Environment</p>
          <h1>Sign in</h1>
          <p className="login-sub">Access dashboards, references and performance services.</p>
          <input type="hidden" name="next" value={next} />
          <label>
            <span>Username</span>
            <input name="username" type="text" autoComplete="username" required />
          </label>
          <label>
            <span>Password</span>
            <input name="password" type="password" autoComplete="current-password" required />
          </label>
          {error ? <p className="login-error">Invalid username or password.</p> : null}
          <button type="submit"><Icon name="lock" size={17} /> Enter environment</button>
          <p className="login-hint">Prototype access: <strong>sga</strong> / <strong>analysis</strong></p>
        </form>
      </section>
    </main>
  );
}
