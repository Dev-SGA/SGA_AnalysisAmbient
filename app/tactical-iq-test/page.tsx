import { PageHeader } from "@/components/PageHeader";

const categories = [
  ["Scanning", "Frequency and timing of information pickup before receiving."],
  ["Decision speed", "How quickly the player selects a viable action under pressure."],
  ["Spatial awareness", "Recognition of teammates, opponents, space and cover."],
  ["Game moments", "Understanding of transition, possession, defensive and attacking phases."],
  ["Role execution", "Decision consistency with the player's positional responsibility."],
] as const;

export default function TacticalIqTestPage() {
  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="Assessment environment"
        title="Tactical IQ Test"
        description="Prototype shell for a future interactive tactical assessment product."
        meta="Assessment prototype"
      />

      <section className="iq-layout">
        <div className="iq-intro panel-card">
          <p className="eyebrow">Test blueprint</p>
          <h2>Decision-making under game context</h2>
          <p>
            This initial structure reserves the environment for scenario-based questions, video clips,
            timed decisions and player response reports.
          </p>
          <button type="button" disabled>Start test — coming soon</button>
        </div>
        <div className="iq-categories">
          {categories.map(([title, description], index) => (
            <article className="panel-card" key={title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
