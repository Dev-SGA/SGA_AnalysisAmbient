import { Icon } from "@/components/Icon";
import { PageHeader } from "@/components/PageHeader";
import { ATHLETE_DASHBOARDS } from "@/lib/dashboards";
import { t } from "@/lib/i18n";
import { getLang } from "@/lib/lang-server";
import { getSession } from "@/lib/session";
import { canSeePlayer } from "@/lib/users";

export default async function DashboardsPage() {
  const lang = await getLang();
  const session = await getSession();
  const visible = ATHLETE_DASHBOARDS.filter((d) => session && canSeePlayer(session, d.slug));
  const totalMatches = visible.reduce((sum, dashboard) => sum + dashboard.matches, 0);

  return (
    <div className="page-stack">
      <PageHeader
        eyebrow={t("page.dashboards.eyebrow", lang)}
        title={t("label.dashboards", lang)}
        description={t("page.dashboards.desc", lang)}
        meta={`${visible.length} ${t("page.dashboards.athletes", lang)} · ${totalMatches} ${t("page.dashboards.matches", lang)}`}
      />

      <section className="player-grid">
        {visible.length === 0 ? <p className="lib-empty">{t("page.dashboards.none", lang)}</p> : null}
        {visible.map((d) => (
          <a
            key={d.slug}
            href={d.deploymentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="player-card"
            aria-label={`${t("page.dashboards.open", lang)}: ${d.athlete}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={d.photo} alt={d.athlete} loading="lazy" />
            <span className="player-card-open"><Icon name="external" size={16} /></span>
            <span className="player-card-info">
              <strong>{d.athlete}</strong>
              <small>{d.club}</small>
              <em>{d.matches} {d.matches === 1 ? t("page.dashboards.match", lang) : t("page.dashboards.matches", lang)}</em>
            </span>
          </a>
        ))}
      </section>
    </div>
  );
}
