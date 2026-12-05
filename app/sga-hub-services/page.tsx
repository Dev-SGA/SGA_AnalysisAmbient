import Link from "next/link";
import { Icon, type IconName } from "@/components/Icon";
import { PageHeader } from "@/components/PageHeader";
import { t } from "@/lib/i18n";
import { getLang } from "@/lib/lang-server";

type Service = {
  title: string;
  icon: IconName;
  description: string;
  includes: string[];
  example?: { href: string; label: string };
};

const services: Service[] = [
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
    title: "Tactical IQ Program",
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
    description: "A personalized plan that follows the athlete from analysis to training and re-evaluation.",
    includes: ["Goals by priority", "Training focus", "Progress review"],
  },
];

const mediaServices: Service[] = [
  {
    title: "Player Profile",
    icon: "individual",
    description: "A professional athlete profile that presents the player to clubs, colleges and scouts.",
    includes: ["Bio, position and key data", "Photos and branding", "Season highlights"],
  },
  {
    title: "Game Cards",
    icon: "image",
    description: "Branded graphics for each match: line-up, result and the player's key numbers.",
    includes: ["Pre-game and post-game cards", "Key stats per match", "Ready for social media"],
  },
  {
    title: "Highlights",
    icon: "play",
    description: "Edited highlight videos of the athlete's best actions, ready to share.",
    includes: ["Match or season highlights", "SGA editing and branding", "Formats for social and scouting"],
  },
  {
    title: "Quick Game Recaps",
    icon: "sessions",
    description: "A short recap of each game: the result, the key moments and the player's contribution.",
    includes: ["Fast turnaround after the match", "Key moments and numbers", "Short video or carousel format"],
  },
];

function ServiceCard({ s }: { s: Service }) {
  return (
    <article className="service-card">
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
  );
}

export default async function SgaHubServicesPage() {
  const lang = await getLang();
  return (
    <div className="page-stack">
      <PageHeader
        eyebrow={t("page.services.eyebrow", lang)}
        title={t("label.services", lang)}
        description={t("page.services.desc", lang)}
        meta={`${services.length + mediaServices.length} ${t("page.services.count", lang)}`}
      />
      <section className="section-block">
        <div className="section-heading">
          <p className="eyebrow">{t("page.services.analysisEyebrow", lang)}</p>
          <h2>{t("page.services.analysisTitle", lang)}</h2>
        </div>
        <div className="service-grid">
          {services.map((s) => <ServiceCard key={s.title} s={s} />)}
        </div>
      </section>
      <section className="section-block">
        <div className="section-heading">
          <p className="eyebrow">{t("page.services.mediaEyebrow", lang)}</p>
          <h2>{t("page.services.mediaTitle", lang)}</h2>
        </div>
        <div className="service-grid">
          {mediaServices.map((s) => <ServiceCard key={s.title} s={s} />)}
        </div>
      </section>
    </div>
  );
}
