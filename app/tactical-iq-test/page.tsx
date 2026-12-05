import { PageHeader } from "@/components/PageHeader";
import { TacticalStudyGuide } from "@/components/TacticalStudyGuide";
import { t } from "@/lib/i18n";
import { getLang } from "@/lib/lang-server";
import { mediaIndex } from "@/lib/media";

export default async function TacticalIqTestPage() {
  const lang = await getLang();
  return (
    <div className="page-stack">
      <PageHeader
        eyebrow={t("page.iq.eyebrow", lang)}
        title={t("label.iq", lang)}
        description={t("page.iq.desc", lang)}
        meta={t("page.iq.meta", lang)}
      />
      <TacticalStudyGuide media={mediaIndex()} />
    </div>
  );
}
