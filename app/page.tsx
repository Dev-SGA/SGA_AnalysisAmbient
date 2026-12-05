import Link from "next/link";
import { Icon } from "@/components/Icon";
import { ATHLETE_DASHBOARDS } from "@/lib/dashboards";
import { NAV_ITEMS, navKey } from "@/lib/navigation";
import { INDICATOR_POSITIONS, TOTAL_UNIQUE_SUB_INDICATORS } from "@/lib/indicators";
import { t } from "@/lib/i18n";
import { getLang } from "@/lib/lang-server";

const sections = NAV_ITEMS.filter((item) => item.href !== "/");
const featured = sections.filter((item) => item.featured);
const others = sections.filter((item) => !item.featured);

export default async function HomePage() {
  const lang = await getLang();
  const stats = [
    { value: String(ATHLETE_DASHBOARDS.length), label: t("home.stat.dashboards", lang) },
    { value: String(INDICATOR_POSITIONS.length), label: t("home.stat.positions", lang) },
    { value: TOTAL_UNIQUE_SUB_INDICATORS.toLocaleString("en-US"), label: t("home.stat.indicators", lang) },
    { value: String(sections.length), label: t("home.stat.sections", lang) },
  ];
  return (
    <div className="home-page">
      <section className="hero-panel">
        <div className="hero-copy">
          <p className="eyebrow">{t("home.eyebrow", lang)}</p>
          <h1>{t("home.title1", lang)}<br />{t("home.title2", lang)}</h1>
          <p className="hero-lede">{t("home.lede", lang)}</p>
          <div className="hero-actions">
            <Link href="/dashboards" className="button-primary">{t("home.explore", lang)} <Icon name="arrow" size={16} /></Link>
            <Link href="/tactical-iq-test" className="button-secondary">{t("home.iq", lang)}</Link>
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
          <p className="eyebrow">{t("home.highlights", lang)}</p>
          <h2>{t("home.start", lang)}</h2>
        </div>
        <div className="feature-grid">
          {featured.map((item) => (
            <Link href={item.href} className="feature-card" key={item.href}>
              <span className="feature-icon"><Icon name={item.icon} size={28} /></span>
              <h3>{t(navKey(item, "label"), lang)}</h3>
              <p>{t(navKey(item, "desc"), lang)}</p>
              <span className="feature-cta">{t(navKey(item, "cta"), lang)} <Icon name="arrow" size={15} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <p className="eyebrow">{t("home.else", lang)}</p>
          <h2>{t("home.more", lang)}</h2>
        </div>
        <div className="menu-card-grid">
          {others.map((item) => (
            <Link href={item.href} className="menu-card" key={item.href}>
              <span className="menu-card-icon"><Icon name={item.icon} size={22} /></span>
              <span className="menu-card-content">
                <strong>{t(navKey(item, "label"), lang)}</strong>
                <small>{t(navKey(item, "desc"), lang)}</small>
              </span>
              <Icon name="chevron" size={18} />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
