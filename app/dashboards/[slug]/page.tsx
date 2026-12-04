import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { ATHLETE_DASHBOARDS, getAthleteDashboard } from "@/lib/dashboards";

type DashboardDetailProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return ATHLETE_DASHBOARDS.map((dashboard) => ({ slug: dashboard.slug }));
}

export default async function DashboardDetailPage({ params }: DashboardDetailProps) {
  const { slug } = await params;
  const dashboard = getAthleteDashboard(slug);
  if (!dashboard) notFound();

  return (
    <div className="page-stack">
      <Link href="/dashboards" className="back-link">← Back to dashboards</Link>
      <PageHeader
        eyebrow="Athlete dashboard"
        title={dashboard.athlete}
        description={`${dashboard.club} · ${dashboard.matches} mapped matches · source repository ${dashboard.repository}`}
        meta={dashboard.deploymentUrl ? "Live app connected" : "Deployment URL pending"}
      />

      {dashboard.deploymentUrl ? (
        <section className="embed-panel tall-embed">
          <iframe src={dashboard.deploymentUrl} title={`${dashboard.athlete} dashboard`} />
        </section>
      ) : (
        <section className="setup-panel">
          <div>
            <p className="eyebrow">Integration placeholder</p>
            <h2>Connect the deployed Vercel app here</h2>
            <p>
              The hub is ready to embed or deep-link this athlete dashboard. Add the production Vercel URL
              to <code>deploymentUrl</code> in <code>lib/dashboards.ts</code> once the final deployment address is confirmed.
            </p>
          </div>
          <a href={dashboard.repositoryUrl} target="_blank" rel="noopener noreferrer" className="button-primary">
            Open source repository
          </a>
        </section>
      )}
    </div>
  );
}
