import { PageHeader } from "@/components/PageHeader";
import { ReferenceLibrary } from "@/components/ReferenceLibrary";

const folders = [
  { name: "Game moments", description: "Defending, pressing, building and final third — individual reading of each moment." },
  { name: "Positional references", description: "What good looks like for each position." },
  { name: "Video clip libraries", description: "Example clips used to illustrate actions in sessions." },
  { name: "Report templates", description: "Game reports, season reviews and development plans." },
];

export default function IndividualAnalysisReferencesPage() {
  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="Session material"
        title="Individual Analysis References"
        description="The individual-analysis references we keep in the Drive, organised in folders to use during sessions."
        meta="Library"
      />
      <ReferenceLibrary storageKey="sga-refs-individual-v1" seed={folders} hint="· paste the Drive link of each reference" />
    </div>
  );
}
