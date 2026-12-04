import { PageHeader } from "@/components/PageHeader";
import { ReferenceCards } from "@/components/ReferenceCards";

const cards = [
  {
    title: "Match analysis framework",
    kicker: "Individual",
    description: "Base structure for evaluating actions, decisions and execution within game context.",
    items: ["Game moments", "Role expectations", "Action quality", "Clip evidence"],
  },
  {
    title: "Positional indicators",
    kicker: "Reference",
    description: "Position-specific technical, tactical, physical and behavioral signal groups.",
    items: ["Core actions", "Progression markers", "Risk profile", "Development priorities"],
  },
  {
    title: "Video tagging taxonomy",
    kicker: "Workflow",
    description: "Shared language for labeling clips and connecting video evidence to reports.",
    items: ["Action type", "Pressure context", "Field zone", "Outcome grade"],
  },
  {
    title: "Report templates",
    kicker: "Output",
    description: "Reusable structures for individual reports, progress reviews and comparison notes.",
    items: ["Game report", "Season report", "Development plan", "Benchmark summary"],
  },
];

export default function IndividualAnalysisReferencesPage() {
  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="Methodology library"
        title="Individual Analysis References"
        description="Initial taxonomy for individual player analysis resources, templates and evaluation workflows."
        meta="Structure prototype"
      />
      <ReferenceCards cards={cards} />
    </div>
  );
}
