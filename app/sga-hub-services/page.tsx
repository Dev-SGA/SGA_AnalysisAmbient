import Link from "next/link";
import { Icon, type IconName } from "@/components/Icon";
import { PageHeader } from "@/components/PageHeader";
import { t } from "@/lib/i18n";
import { getLang } from "@/lib/lang-server";

const services: {
  title: string;
  icon: IconName;
  description: string;
  includes: string[];
  example?: { href: string; label: string };
}[] = [
  {
    title: "Athlete Stats Dashboard",
    icon: "dashboards",
    description: "A personal dashboard with match-by-match statistics, video clips and season totals.",
    includes: ["Per-match and season view", "Linked video clips", "PDF export"],
    example: { href: "/dashboards", label: "See dashboard examples" },
  },
  {
    title: "Individual Performance Report",
    icon: "individual",
    description: "The SGA report that turns a match or period into clear strengths and development priorities.",
    includes: ["Key actions and decisions", "Evidence clips", "Development priorities"],
  },
  {
    title: "Position Indicator Evaluation",
    icon: "indicators",
    description: "Evaluation of the athlete against the SGA indicator bank for his position.",
    includes: ["Cognitive and motor reading", "Priority per sub-indicator", "Success rate per action"],
    example: { href: "/player-indicators-references", label: "See the indicator bank" },
  },
  {
    title: "Tactical IQ Programme",
    icon: "iq",
    description: "Study guide with plays and questions to build tactical knowledge outside the pitch.",
    includes: ["Questions by game moment", "Explained answers", "Progress tracking"],
    example: { href: "/tactical-iq-test", label: "Try the study guide" },
  },
  {
    title: "Team Analysis",
    icon: "team",
    description: "Collective reading of a team: principles, phases of the game and opponent preparation.",
    includes: ["Phases of the game", "Opponent scouting", "Unit analysis"],
    example: { href: "/team-analysis-references", label: "See team references" },
  },
  {
    title: "Development Plan",
    icon: "achievements",
    description: "A personalised plan that follows the athlete from analysis to training and re-evaluation.",
    includes: ["Goals by priority", "Training focus", "Progress review"],
  },
];

export default async function SgaHubServicesPage() {
  const lang = await getLang();
  return (
    <div className="page-stack">
      <PageHeader
        eyebrow={t("page.services.eyebrow", lang)}
        title={t("label.services", lang)}
        description={t("page.services.desc", lang)}
        meta={`${services.length} ${t("page.services.count", lang)}`}
      />
      <section className="service-grid">
        {services.map((s) => (
          <article className="service-card" key={s.title}>
            <span className="feature-icon"><Icon name={s.icon} size={26} /></span>
            <h2>{s.title}</h2>
            <p>{s.description}</p>
            <ul>{s.includes.map((i) => <li key={i}><Icon name="check" size={14} /> {i}</li>)}</ul>
            {s.example ? (
              <Link href={s.example.href} className="button-card">{s.example.label} <Icon name="arrow" size={14} /></Link>
            ) : (
              <span className="service-soon">Example coming soon</span>
            )}
          </article>
        ))}
      </section>
    </div>
  );
}
