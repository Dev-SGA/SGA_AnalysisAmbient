import { PageHeader } from "@/components/PageHeader";
import { ReferenceLibrary } from "@/components/ReferenceLibrary";

const folders = [
  { name: "Principles of play", description: "Team identity and principles for each phase." },
  { name: "Phases of the game", description: "Organisation with and without the ball, and transitions." },
  { name: "Opponent analysis", description: "Models for reading and preparing against opponents." },
  { name: "Set pieces", description: "Attacking and defending set-piece references." },
];

export default function TeamAnalysisReferencesPage() {
  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="Session material"
        title="Team Analysis References"
        description="The team-analysis references we keep in the Drive, organised in folders to use during sessions."
        meta="Library"
      />
      <ReferenceLibrary storageKey="sga-refs-team-v1" seed={folders} hint="· paste the Drive link of each reference" />
    </div>
  );
}
