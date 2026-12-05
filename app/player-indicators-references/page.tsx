import { IndicatorBrowser } from "@/components/IndicatorBrowser";
import { PageHeader } from "@/components/PageHeader";
import type { MediaIndex } from "@/components/MediaButton";
import { t } from "@/lib/i18n";
import { INDICATOR_SOURCE } from "@/lib/indicators";
import { getLang } from "@/lib/lang-server";
import { mediaIndex } from "@/lib/media";

export default async function PlayerIndicatorsReferencesPage() {
  const lang = await getLang();
  const media: MediaIndex = mediaIndex();
  return (
    <div className="page-stack">
      <PageHeader
        eyebrow={t("page.indicators.eyebrow", lang)}
        title={t("label.indicators", lang)}
        description={t("page.indicators.desc", lang)}
        meta={`${t("ind.source", lang)}: ${INDICATOR_SOURCE}`}
      />
      <IndicatorBrowser media={media} />
      <section className="section-block">
        <div className="section-heading">
          <p className="eyebrow">{t("page.indicators.mapEyebrow", lang)}</p>
          <h2>{t("page.indicators.mapTitle", lang)}</h2>
        </div>
        <div className="embed-panel mindmap-embed">
          <iframe src="/references/sga-profile-scouting-map.html" title="SGA Profile Scouting Map" />
        </div>
      </section>
    </div>
  );
}
