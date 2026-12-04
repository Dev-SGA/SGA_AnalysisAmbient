import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { ATHLETE_DASHBOARDS } from "@/lib/dashboards";

export default function DashboardsPage() {
  const totalMatches = ATHLETE_DASHBOARDS.reduce((sum, dashboard) => sum + dashboard.matches, 0);

  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="Athlete intelligence"
        title="Dashboards"
        description="Central access point for the individual athlete dashboard applications already maintained in the SGA GitHub organization."
        meta={`${ATHLETE_DASHBOARDS.length} athletes · ${totalMatches} matches`}
      />

      <section className="dashboard-grid">
        {ATHLETE_DASHBOARDS.map((dashboard) => (
          <article className="dashboard-card" key={dashboard.slug} style={{ "--card-accent": dashboard.accent } as React.CSSProperties}>
            <div className="dashboard-card-top">
              <span className="dashboard-avatar">{dashboard.athlete.split(" ").map((part) => part[0]).slice(0, 2).join("")}</span>
              <span className="status-pill status-prototype">linked repo</span>
            </div>
            <h2>{dashboard.athlete}</h2>
            <p>{dashboard.club}</p>
            <dl>
              <div><dt>Matches</dt><dd>{dashboard.matches}</dd></div>
              <div><dt>Source</dt><dd>{dashboard.repository}</dd></div>
            </dl>
            <div className="dashboard-actions">
              <Link href={`/dashboards/${dashboard.slug}`} className="button-card">Open hub view</Link>
              <a href={dashboard.repositoryUrl} target="_blank" rel="noopener noreferrer" className="button-link">Repository</a>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
