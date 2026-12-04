"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";
import { useLocalStorage } from "@/components/useLocalStorage";
import { MOMENTS, QUESTIONS, type Moment } from "@/lib/tactical";

export function TacticalStudyGuide() {
  const [filter, setFilter] = useState<Moment | "All">("All");
  const { value: answers, update, reset } = useLocalStorage<Record<string, number>>("sga-tiq-answers-v1", {});

  const visible = QUESTIONS.filter((q) => filter === "All" || q.moment === filter);
  const answered = QUESTIONS.filter((q) => answers[q.id] !== undefined);
  const correct = answered.filter((q) => answers[q.id] === q.answer).length;

  return (
    <div className="tiq">
      <section className="tiq-concepts">
        {MOMENTS.map((m) => (
          <button key={m.name} type="button" className={`tiq-concept ${filter === m.name ? "active" : ""}`} onClick={() => setFilter(filter === m.name ? "All" : m.name)}>
            <h3>{m.name}</h3>
            <p>{m.summary}</p>
            <ul>{m.keys.map((k) => <li key={k}>{k}</li>)}</ul>
          </button>
        ))}
      </section>

      <div className="tiq-bar">
        <div className="ind-tabs">
          {(["All", ...MOMENTS.map((m) => m.name)] as const).map((name) => (
            <button key={name} className={filter === name ? "active" : ""} onClick={() => setFilter(name)}>{name}</button>
          ))}
        </div>
        <div className="tiq-score">
          <strong>{correct}/{answered.length}</strong> correct · {answered.length}/{QUESTIONS.length} answered
          <button type="button" onClick={() => reset()}><Icon name="reset" size={14} /> Restart</button>
        </div>
      </div>

      <div className="tiq-list">
        {visible.map((q) => {
          const chosen = answers[q.id];
          const done = chosen !== undefined;
          return (
            <article key={q.id} className="tiq-card">
              <header>
                <span className="status-pill status-ready">{q.moment}</span>
                <span className="tiq-pos">{q.position}</span>
              </header>
              <h3>{q.title}</h3>
              <div className="tiq-clip">
                {q.clipUrl ? <a href={q.clipUrl} target="_blank" rel="noopener noreferrer"><Icon name="sessions" size={22} /> Watch the clip</a> : <span><Icon name="sessions" size={22} /> Clip to be added</span>}
              </div>
              <p className="tiq-situation">{q.situation}</p>
              <p className="tiq-question">{q.question}</p>
              <div className="tiq-options">
                {q.options.map((opt, i) => {
                  const state = !done ? "" : i === q.answer ? "right" : i === chosen ? "wrong" : "dim";
                  return (
                    <button key={opt} type="button" disabled={done} className={`tiq-option ${state}`} onClick={() => update((a) => ({ ...a, [q.id]: i }))}>
                      <span>{String.fromCharCode(65 + i)}</span>{opt}
                    </button>
                  );
                })}
              </div>
              {done ? (
                <p className={`tiq-explain ${chosen === q.answer ? "right" : "wrong"}`}>
                  <strong>{chosen === q.answer ? "Correct." : "Not quite."}</strong> {q.explanation}
                </p>
              ) : null}
            </article>
          );
        })}
      </div>
      <p className="ind-note">Sample questions to show the format. Answers are saved in this browser. New plays and clips can be added to <code>lib/tactical.ts</code>.</p>
    </div>
  );
}
