import { PageHeader } from "@/components/PageHeader";
import { ReferenceLibrary } from "@/components/ReferenceLibrary";
import { t } from "@/lib/i18n";
import { getLang } from "@/lib/lang-server";

const folders = [
  { name: "Principles of play", description: "Team identity and principles for each phase." },
  { name: "Phases of the game", description: "Organisation with and without the ball, and transitions." },
  { name: "Opponent analysis", description: "Models for reading and preparing against opponents." },
  { name: "Set pieces", description: "Attacking and defending set-piece references." },
];

export default async function TeamAnalysisReferencesPage() {
  const lang = await getLang();
  return (
    <div className="page-stack">
      <PageHeader
        eyebrow={t("page.team.eyebrow", lang)}
        title={t("label.team", lang)}
        description={t("page.team.desc", lang)}
        meta={t("page.library.meta", lang)}
      />
      <ReferenceLibrary storageKey="sga-refs-team-v1" seed={folders} hint="· paste the Drive link of each reference" />
    </div>
  );
}
