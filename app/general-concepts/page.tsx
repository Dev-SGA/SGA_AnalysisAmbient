import { ConceptJourney } from "@/components/ConceptJourney";
import { PageHeader } from "@/components/PageHeader";
import { t } from "@/lib/i18n";
import { getLang } from "@/lib/lang-server";
import { mediaIndex } from "@/lib/media";

export default async function GeneralConceptsPage() {
  const lang = await getLang();
  return (
    <div className="page-stack">
      <PageHeader
        eyebrow={t("page.concepts.eyebrow", lang)}
        title={t("label.concepts", lang)}
        description={t("page.concepts.desc", lang)}
        meta={t("page.concepts.meta", lang)}
      />
      <ConceptJourney media={mediaIndex()} />
    </div>
  );
}
