import { PageHeader } from "@/components/PageHeader";
import { ReferenceCards } from "@/components/ReferenceCards";

const cards = [
  {
    title: "Team principles",
    kicker: "Collective",
    description: "Reference model for team identity, principles of play and phase-specific behaviors.",
    items: ["Build-up", "Progression", "Final third", "Defensive organization"],
  },
  {
    title: "Opponent analysis",
    kicker: "Preparation",
    description: "Structure for scanning opponent tendencies, strengths, weaknesses and match plans.",
    items: ["Formation", "Key players", "Set pieces", "Exploitable spaces"],
  },
  {
    title: "Collective metrics",
    kicker: "Data",
    description: "Team-level indicators for territory, possession value, pressure and transition control.",
    items: ["Field tilt", "PPDA", "xG flow", "Recovery height"],
  },
  {
    title: "Unit analysis",
    kicker: "Lines",
    description: "Evaluation references for defensive, midfield and attacking units inside the team model.",
    items: ["Compactness", "Spacing", "Cover shadow", "Line breaking"],
  },
];

export default function TeamAnalysisReferencesPage() {
  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="Methodology library"
        title="Team Analysis References"
        description="Initial structure for collective analysis models, opponent preparation and team performance references."
        meta="Structure prototype"
      />
      <ReferenceCards cards={cards} />
    </div>
  );
}
