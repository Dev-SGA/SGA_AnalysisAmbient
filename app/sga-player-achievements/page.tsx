import { PageHeader } from "@/components/PageHeader";

const achievementGroups = [
  {
    title: "Performance milestones",
    description: "Season ratings, match impact, consistency streaks and statistical career highs.",
    count: "0 records",
  },
  {
    title: "Development achievements",
    description: "Progress against individual plans, position-specific growth and training outcomes.",
    count: "0 records",
  },
  {
    title: "Tactical recognition",
    description: "Decision-making improvements, Tactical IQ results and game intelligence markers.",
    count: "0 records",
  },
  {
    title: "Media evidence",
    description: "Selected clips, best actions and curated moments linked to achievement records.",
    count: "0 records",
  },
];

export default function SgaPlayerAchievementsPage() {
  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="Player recognition"
        title="SGA Player Achievements"
        description="Initial wall for achievements, development milestones and evidence-backed player recognition."
        meta="Empty-state prototype"
      />
      <section className="achievement-grid">
        {achievementGroups.map((group) => (
          <article className="achievement-card" key={group.title}>
            <div className="achievement-medal">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/sga-symbol-white.png" alt="" />
            </div>
            <h2>{group.title}</h2>
            <p>{group.description}</p>
            <span>{group.count}</span>
          </article>
        ))}
      </section>
    </div>
  );
}
