import { Icon } from "@/components/Icon";
import { PageHeader } from "@/components/PageHeader";
import { ATHLETE_DASHBOARDS } from "@/lib/dashboards";

export default function DashboardsPage() {
  const totalMatches = ATHLETE_DASHBOARDS.reduce((sum, dashboard) => sum + dashboard.matches, 0);

  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="Athlete intelligence"
        title="Dashboards"
        description="Click an athlete to open his stats dashboard — match-by-match numbers, clips and season totals."
        meta={`${ATHLETE_DASHBOARDS.length} athletes · ${totalMatches} matches`}
      />

      <section className="player-grid">
        {ATHLETE_DASHBOARDS.map((d) => (
          <a
            key={d.slug}
            href={d.deploymentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="player-card"
            aria-label={`Open ${d.athlete} dashboard`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={d.photo} alt={d.athlete} loading="lazy" />
            <span className="player-card-open"><Icon name="external" size={16} /></span>
            <span className="player-card-info">
              <strong>{d.athlete}</strong>
              <small>{d.club}</small>
              <em>{d.matches} {d.matches === 1 ? "match" : "matches"}</em>
            </span>
          </a>
        ))}
      </section>
    </div>
  );
}
