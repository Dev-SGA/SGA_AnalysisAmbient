import { IndicatorManager } from "@/components/IndicatorManager";
import { PageHeader } from "@/components/PageHeader";

export default function PlayerIndicatorsReferencesPage() {
  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="Methodology library"
        title="Player Indicators References"
        description="The full SGA indicator bank by position — sub-moment, indicator, aspect and sub-indicator. Add or remove any stage."
        meta="Source: SGA_Indicadores_por_Posicao.xlsx"
      />
      <IndicatorManager />
      <section className="section-block">
        <div className="section-heading">
          <p className="eyebrow">Visual reference</p>
          <h2>Interactive mind map</h2>
        </div>
        <div className="embed-panel mindmap-embed">
          <iframe src="/references/sga-indicator-mindmap.html" title="SGA player indicators mind map" />
        </div>
      </section>
    </div>
  );
}
