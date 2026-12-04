import Link from "next/link";
import { ATHLETE_DASHBOARDS } from "@/lib/dashboards";
import { NAV_ITEMS } from "@/lib/navigation";

const quickStats = [
  { value: String(ATHLETE_DASHBOARDS.length), label: "Athlete dashboards" },
  { value: String(ATHLETE_DASHBOARDS.reduce((sum, item) => sum + item.matches, 0)), label: "Mapped matches" },
  { value: "9", label: "Environment sections" },
  { value: "1", label: "Interactive reference" },
];

export default function HomePage() {
  return (
    <div className="home-page">
      <section className="hero-panel">
        <div className="hero-copy">
          <p className="eyebrow">SGA Performance Intelligence</p>
          <h1>Analysis environment for player development.</h1>
          <p className="hero-lede">
            A centralized hub for athlete dashboards, reference frameworks, tactical evaluation and
            SGA performance services — structured as a Vercel-ready Next.js application.
          </p>
          <div className="hero-actions">
            <Link href="/dashboards" className="button-primary">Explore dashboards</Link>
            <Link href="/player-indicators-references" className="button-secondary">Open indicator map</Link>
          </div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="hero-orbit hero-orbit-one" />
          <div className="hero-orbit hero-orbit-two" />
          <div className="hero-card hero-card-main">
            <span>Analysis Index</span>
            <strong>92</strong>
            <small>Prototype metric</small>
          </div>
          <div className="hero-card hero-card-floating">
            <span>Player refs</span>
            <strong>Active</strong>
          </div>
        </div>
      </section>

      <section className="stats-strip" aria-label="Environment summary">
        {quickStats.map((stat) => (
          <div key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </section>

      <section className="section-block">
        <div className="section-heading">
          <p className="eyebrow">Navigation</p>
          <h2>Environment sections</h2>
        </div>
        <div className="menu-card-grid">
          {NAV_ITEMS.filter((item) => item.href !== "/").map((item) => (
            <Link href={item.href} className="menu-card" key={item.href}>
              <span className="menu-card-short">{item.short}</span>
              <span className="menu-card-content">
                <strong>{item.label}</strong>
                <small>{item.description}</small>
              </span>
              <span className={`status-pill status-${item.status ?? "prototype"}`}>
                {item.status === "empty" ? "blank" : item.status ?? "prototype"}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
