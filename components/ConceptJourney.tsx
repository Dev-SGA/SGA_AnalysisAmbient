"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";
import { useLang } from "@/components/LangProvider";
import { MediaButton, collectMedia, type MediaIndex } from "@/components/MediaButton";
import { L } from "@/lib/i18n";
import { STAGES, conceptMediaKey } from "@/lib/concepts";

const pad = (n: number) => String(n).padStart(2, "0");

export function ConceptJourney({ media }: { media: MediaIndex }) {
  const { lang, t } = useLang();
  const [stageNo, setStageNo] = useState(1);
  const stage = STAGES.find((s) => s.number === stageNo) ?? STAGES[0];
  const first = stage.concepts[0].week;
  const last = stage.concepts[stage.concepts.length - 1].week;

  return (
    <div className="ind">
      <div className="ind-tabs" role="tablist" aria-label={t("page.concepts.stage")}>
        {STAGES.map((s) => (
          <button key={s.number} role="tab" aria-selected={s.number === stageNo} className={s.number === stageNo ? "active" : ""} onClick={() => setStageNo(s.number)}>
            {pad(s.number)} · {L(s.title, lang)}
          </button>
        ))}
      </div>

      <p className="ind-count">
        <strong>{t("page.concepts.stage")} {stage.number}</strong> {L(stage.subtitle, lang)}
        <span className="status-pill status-ready">{t("page.concepts.weeks")} {pad(first)}–{pad(last)}</span>
      </p>

      <section className="lib-grid">
        {stage.concepts.map((c) => {
          const title = L(c.title, lang);
          return (
            <article key={c.week} className="lib-folder">
              <header>
                <span className="lib-folder-icon"><Icon name="concepts" size={22} /></span>
                <div>
                  <h3>{title}</h3>
                  <p>{t("page.concepts.week")} {pad(c.week)}</p>
                </div>
                <MediaButton title={title} items={collectMedia(media, conceptMediaKey(c.week))} />
              </header>
              <p className="concept-text">{L(c.text, lang)}</p>
            </article>
          );
        })}
      </section>

      <div className="ind-guide">
        <p><strong>{t("page.concepts.outcome")}</strong> {L(stage.outcome, lang)}</p>
      </div>
    </div>
  );
}
