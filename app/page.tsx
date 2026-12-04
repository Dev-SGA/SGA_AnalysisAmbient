import Link from "next/link";
import { Icon } from "@/components/Icon";
import { ATHLETE_DASHBOARDS } from "@/lib/dashboards";
import { NAV_ITEMS } from "@/lib/navigation";

const totalMatches = ATHLETE_DASHBOARDS.reduce((sum, item) => sum + item.matches, 0);

const quickStats = [
  { value: String(ATHLETE_DASHBOARDS.length), label: "Athlete dashboards" },
  { value: String(totalMatches), label: "Matches analysed" },
  { value: "8", label: "Analysis modules" },
  { value: "1", label: "Interactive reference" },
];

export default function HomePage() {
  return (
    <div className="home-page">
      <section className="hero-panel">
        <div className="hero-copy">
          <p className="eyebrow">SGA Performance · Analysis Environment</p>
          <h1>Data-driven football<br />analysis, in one place.</h1>
          <p className="hero-lede">
            Athlete dashboards, indicator references, tactical evaluation and performance services —
            everything SGA uses to unlock the full potential of each player.
          </p>
          <div className="hero-actions">
            <Link href="/dashboards" className="button-primary">Explore dashboards <Icon name="arrow" size={16} /></Link>
            <Link href="/player-indicators-references" className="button-secondary">Open indicator map</Link>
          </div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="hero-ring hero-ring-one" />
          <div className="hero-ring hero-ring-two" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/sga-vertical-white.png" alt="" className="hero-logo" />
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
          <div>
            <p className="eyebrow">Navigate</p>
            <h2>Environment sections</h2>
          </div>
        </div>
        <div className="menu-card-grid">
          {NAV_ITEMS.filter((item) => item.href !== "/").map((item) => (
            <Link href={item.href} className="menu-card" key={item.href}>
              <span className="menu-card-icon"><Icon name={item.icon} size={22} /></span>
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
