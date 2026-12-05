"use client";

import { Icon } from "@/components/Icon";
import { useLang } from "@/components/LangProvider";
import { MediaButton, collectMedia, type MediaIndex } from "@/components/MediaButton";
import type { TKey } from "@/lib/i18n";

// Template PDFs are attached in data/media.json under keys like "report/individual/post-game".
const GROUPS: { key: "individual" | "team"; title: TKey; reports: { key: string; title: TKey }[] }[] = [
  {
    key: "individual",
    title: "page.reports.individual",
    reports: [
      { key: "post-game", title: "report.post" },
      { key: "x-ray", title: "report.xray" },
      { key: "reference", title: "report.reference" },
      { key: "pre-game", title: "report.pre" },
    ],
  },
  {
    key: "team",
    title: "page.reports.team",
    reports: [
      { key: "post-game", title: "report.post" },
      { key: "pre-game", title: "report.pre" },
    ],
  },
];

export function ReportTemplates({ media }: { media: MediaIndex }) {
  const { t } = useLang();
  return (
    <>
      {GROUPS.map((g) => (
        <section key={g.key} className="section-block">
          <div className="section-heading">
            <p className="eyebrow">{t("label.reports")}</p>
            <h2>{t(g.title)}</h2>
          </div>
          <div className="lib-grid">
            {g.reports.map((r) => {
              const items = collectMedia(media, `report/${g.key}/${r.key}`).map((m) => ({ ...m, kind: m.kind ?? "document" as const }));
              return (
                <article key={r.key} className="lib-folder">
                  <header>
                    <span className="lib-folder-icon"><Icon name={g.key === "team" ? "team" : "individual"} size={22} /></span>
                    <div>
                      <h3>{t(r.title)}</h3>
                      <p>{t(g.title)}</p>
                    </div>
                    <MediaButton title={`${t(r.title)} · ${t(g.title)}`} items={items} label="PDF" />
                  </header>
                  {items.length === 0 ? <p className="concept-text">{t("page.reports.pending")}</p> : null}
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </>
  );
}
