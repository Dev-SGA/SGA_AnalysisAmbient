import { PageHeader } from "@/components/PageHeader";

export default function PlayerIndicatorsReferencesPage() {
  return (
    <div className="page-stack mindmap-page">
      <PageHeader
        eyebrow="Methodology library"
        title="Player Indicators References"
        description="Interactive mind map of technical, tactical and physical indicators by position."
        meta="Interactive map"
      />
      <section className="embed-panel mindmap-embed">
        <iframe src="/references/sga-indicator-mindmap.html" title="SGA player indicators mind map" />
      </section>
    </div>
  );
}
