import { PageHeader } from "@/components/PageHeader";
import { ReportTemplates } from "@/components/ReportTemplates";
import { t } from "@/lib/i18n";
import { getLang } from "@/lib/lang-server";
import { mediaIndex } from "@/lib/media";

export default async function ReportTemplatesPage() {
  const lang = await getLang();
  return (
    <div className="page-stack">
      <PageHeader
        eyebrow={t("page.reports.eyebrow", lang)}
        title={t("label.reports", lang)}
        description={t("page.reports.desc", lang)}
        meta={t("page.reports.meta", lang)}
      />
      <ReportTemplates media={mediaIndex()} />
    </div>
  );
}
