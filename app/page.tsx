import Link from "next/link";
import { Icon } from "@/components/Icon";
import { ATHLETE_DASHBOARDS } from "@/lib/dashboards";
import { NAV_ITEMS } from "@/lib/navigation";
import indicators from "@/data/indicators.json";

const sections = NAV_ITEMS.filter((item) => item.href !== "/");
const featured = sections.filter((item) => item.featured);
const others = sections.filter((item) => !item.featured);

const indicatorCount = indicators.positions.reduce((sum, p) => sum + p.rows.length, 0);

const stats = [
  { value: String(ATHLETE_DASHBOARDS.length), label: "Athlete dashboards" },
  { value: String(indicators.positions.length), label: "Positions mapped" },
  { value: String(indicatorCount), label: "Indicators in the bank" },
  { value: String(sections.length), label: "Sections" },
];

export default function HomePage() {
  return (
    <div className="home-page">
      <section className="hero-panel">
        <div className="hero-copy">
          <p className="eyebrow">SGA Performance · Analysis Environment</p>
          <h1>Data-driven football<br />analysis, in one place.</h1>
          <p className="hero-lede">
            Dashboards, indicators, references and tactical learning — everything SGA uses to unlock the
            full potential of each player.
          </p>
          <div className="hero-actions">
            <Link href="/dashboards" className="button-primary">Explore dashboards <Icon name="arrow" size={16} /></Link>
            <Link href="/tactical-iq-test" className="button-secondary">Tactical IQ study guide</Link>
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
        {stats.map((stat) => (
          <div key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </section>

      <section className="section-block">
        <div className="section-heading">
          <p className="eyebrow">Highlights</p>
          <h2>Start here</h2>
        </div>
        <div className="feature-grid">
          {featured.map((item) => (
            <Link href={item.href} className="feature-card" key={item.href}>
              <span className="feature-icon"><Icon name={item.icon} size={28} /></span>
              <h3>{item.label}</h3>
              <p>{item.description}</p>
              <span className="feature-cta">{item.cta} <Icon name="arrow" size={15} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <p className="eyebrow">Everything else</p>
          <h2>More sections</h2>
        </div>
        <div className="menu-card-grid">
          {others.map((item) => (
            <Link href={item.href} className="menu-card" key={item.href}>
              <span className="menu-card-icon"><Icon name={item.icon} size={22} /></span>
              <span className="menu-card-content">
                <strong>{item.label}</strong>
                <small>{item.description}</small>
              </span>
              <Icon name="chevron" size={18} />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
