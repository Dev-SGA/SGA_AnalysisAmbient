import { PageHeader } from "@/components/PageHeader";
import { TacticalStudyGuide } from "@/components/TacticalStudyGuide";

export default function TacticalIqTestPage() {
  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="Athlete learning"
        title="Tactical IQ Test"
        description="A study guide for athletes: real plays and questions to build tactical knowledge across every moment of the game."
        meta="Study guide"
      />
      <TacticalStudyGuide />
    </div>
  );
}
