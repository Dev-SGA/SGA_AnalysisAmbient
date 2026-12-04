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
          <img src="/brand/sga-logo-horizontal-trim.png" alt="SGA" />
          <p className="eyebrow">SGA Analysis Environment</p>
          <h1>Performance intelligence hub</h1>
          <p>
            Sign in to access dashboards, methodology references, tactical evaluation tools and
            athlete achievement tracking.
          </p>
        </div>

        <form className="login-form" action="/api/login" method="post">
          <input type="hidden" name="next" value={next} />
          <label>
            <span>Username</span>
            <input name="username" type="text" autoComplete="username" placeholder="sga" required />
          </label>
          <label>
            <span>Password</span>
            <input name="password" type="password" autoComplete="current-password" placeholder="analysis" required />
          </label>
          {error ? <p className="login-error">Invalid username or password.</p> : null}
          <button type="submit">Enter environment</button>
          <p className="login-hint">
            Prototype access: <strong>sga</strong> / <strong>analysis</strong>. Configure
            <code> SGA_LOGIN_USER</code>, <code>SGA_LOGIN_PASSWORD</code> and
            <code> SGA_AUTH_SECRET</code> in Vercel for production.
          </p>
        </form>
      </section>
    </main>
  );
}
