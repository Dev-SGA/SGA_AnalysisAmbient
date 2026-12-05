import { PageHeader } from "@/components/PageHeader";
import { ReferenceLibrary } from "@/components/ReferenceLibrary";
import { t } from "@/lib/i18n";
import { getLang } from "@/lib/lang-server";

const folders = [
  { name: "Game moments", description: "Defending, pressing, building and final third — individual reading of each moment." },
  { name: "Positional references", description: "What good looks like for each position." },
  { name: "Video clip libraries", description: "Example clips used to illustrate actions in sessions." },
  { name: "Report templates", description: "Game reports, season reviews and development plans." },
];

export default async function IndividualAnalysisReferencesPage() {
  const lang = await getLang();
  return (
    <div className="page-stack">
      <PageHeader
        eyebrow={t("page.individual.eyebrow", lang)}
        title={t("label.individual", lang)}
        description={t("page.individual.desc", lang)}
        meta={t("page.library.meta", lang)}
      />
      <ReferenceLibrary storageKey="sga-refs-individual-v1" seed={folders} hint="· paste the Drive link of each reference" />
    </div>
  );
}
