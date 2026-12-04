"use client";

import { useMemo, useState } from "react";
import { Icon } from "@/components/Icon";
import { useLocalStorage } from "@/components/useLocalStorage";
import {
  GUIDE,
  POSITIONS,
  baselineTrees,
  countMicros,
  uid,
  type Aspect,
  type Dimension,
  type IndicatorTrees,
  type Macro,
  type Submoment,
} from "@/lib/indicators";

const STORAGE_KEY = "sga-indicators-v1";

function AddInline({ label, placeholder, onAdd, withDimension }: {
  label: string;
  placeholder: string;
  onAdd: (name: string, dimension: Dimension) => void;
  withDimension?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [dimension, setDimension] = useState<Dimension>("Cognitivo");

  if (!open)
    return (
      <button type="button" className="ind-add" onClick={() => setOpen(true)}>
        <Icon name="plus" size={14} /> {label}
      </button>
    );

  const submit = () => {
    if (!name.trim()) return;
    onAdd(name.trim(), dimension);
    setName("");
    setOpen(false);
  };

  return (
    <form className="ind-form" onSubmit={(e) => { e.preventDefault(); submit(); }}>
      <input autoFocus value={name} onChange={(e) => setName(e.target.value)} placeholder={placeholder} />
      {withDimension ? (
        <select value={dimension} onChange={(e) => setDimension(e.target.value as Dimension)} aria-label="Dimension">
          <option>Cognitivo</option>
          <option>Motor</option>
        </select>
      ) : null}
      <button type="submit" className="ind-btn ind-btn-ok" aria-label="Confirm"><Icon name="check" size={15} /></button>
      <button type="button" className="ind-btn" onClick={() => setOpen(false)} aria-label="Cancel"><Icon name="close" size={15} /></button>
    </form>
  );
}

function Remove({ onClick, what }: { onClick: () => void; what: string }) {
  return (
    <button type="button" className="ind-remove" onClick={onClick} title={`Remove ${what}`} aria-label={`Remove ${what}`}>
      <Icon name="trash" size={15} />
    </button>
  );
}

export function IndicatorManager() {
  const { value: trees, update, reset, ready } = useLocalStorage<IndicatorTrees>(STORAGE_KEY, useMemo(baselineTrees, []));
  const [position, setPosition] = useState(POSITIONS[0].key);
  const [query, setQuery] = useState("");
  const [closed, setClosed] = useState<Record<string, boolean>>({});
  const [showGuide, setShowGuide] = useState(false);

  const tree = trees[position] ?? [];
  const q = query.trim().toLowerCase();
  const baselineCount = useMemo(() => Object.fromEntries(Object.entries(baselineTrees()).map(([k, v]) => [k, countMicros(v)])), []);

  const edit = (fn: (t: Submoment[]) => Submoment[]) => update((prev) => ({ ...prev, [position]: fn(prev[position] ?? []) }));
  const mapMacro = (smId: string, mcId: string, fn: (m: Macro) => Macro) =>
    edit((t) => t.map((s) => (s.id !== smId ? s : { ...s, macros: s.macros.map((m) => (m.id === mcId ? fn(m) : m)) })));
  const mapAspect = (smId: string, mcId: string, asId: string, fn: (a: Aspect) => Aspect) =>
    mapMacro(smId, mcId, (m) => ({ ...m, aspects: m.aspects.map((a) => (a.id === asId ? fn(a) : a)) }));

  const confirmRemove = (what: string, count: number, run: () => void) => {
    if (count <= 1 || window.confirm(`Remove ${what} and its ${count} indicators?`)) run();
  };

  const toggle = (id: string) => setClosed((c) => ({ ...c, [id]: !c[id] }));
  const setAll = (collapse: boolean) =>
    setClosed(Object.fromEntries(tree.flatMap((s) => [[s.id, collapse], ...s.macros.map((m) => [m.id, collapse] as const)])));

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(trees, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "sga-indicators.json";
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const total = countMicros(tree);
  const edited = total !== baselineCount[position];

  return (
    <div className="ind">
      <div className="ind-tabs" role="tablist">
        {POSITIONS.map((p) => (
          <button
            key={p.key}
            role="tab"
            aria-selected={p.key === position}
            className={p.key === position ? "active" : ""}
            onClick={() => setPosition(p.key)}
          >
            {p.name}
            <em>{ready ? countMicros(trees[p.key] ?? []) : baselineCount[p.key]}</em>
          </button>
        ))}
      </div>

      <div className="ind-toolbar">
        <div className="ind-search">
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search indicators…" aria-label="Search indicators" />
        </div>
        <div className="ind-tools">
          <button type="button" onClick={() => setAll(false)}>Expand all</button>
          <button type="button" onClick={() => setAll(true)}>Collapse all</button>
          <button type="button" onClick={() => setShowGuide((v) => !v)}>{showGuide ? "Hide" : "How it works"}</button>
          <button type="button" onClick={exportJson}><Icon name="download" size={14} /> Export</button>
          <button type="button" onClick={() => window.confirm("Restore the original Excel indicators for all positions?") && reset()}>
            <Icon name="reset" size={14} /> Restore Excel
          </button>
        </div>
      </div>

      {showGuide ? (
        <div className="ind-guide">
          {GUIDE.filter((r) => r.length > 1 && !["P", "N", "INC", "I", "R"].includes(r[0])).slice(0, 9).map(([k, v]) => (
            <p key={k}><strong>{k}</strong> {v}</p>
          ))}
        </div>
      ) : null}

      <p className="ind-count">
        <strong>{total}</strong> indicators · {tree.length} sub-moments
        {edited ? <span className="status-pill status-prototype">edited (vs Excel: {baselineCount[position]})</span> : <span className="status-pill status-ready">matches Excel</span>}
      </p>

      <div className="ind-tree">
        {tree.map((sm) => {
          const smCount = sm.macros.reduce((n, m) => n + m.aspects.reduce((a, as) => a + as.micros.length, 0), 0);
          const smOpen = !closed[sm.id];
          return (
            <section key={sm.id} className="ind-sm">
              <header>
                <button type="button" className="ind-head" onClick={() => toggle(sm.id)} aria-expanded={smOpen}>
                  <span className={`ind-chev ${smOpen ? "open" : ""}`}><Icon name="chevron" size={16} /></span>
                  <h3>{sm.name}</h3>
                  <em>{sm.macros.length} indicators · {smCount} sub-indicators</em>
                </button>
                <Remove what={sm.name} onClick={() => confirmRemove(`sub-moment "${sm.name}"`, smCount, () => edit((t) => t.filter((s) => s.id !== sm.id)))} />
              </header>

              {smOpen ? (
                <div className="ind-body">
                  {sm.macros.map((mc) => {
                    const mcCount = mc.aspects.reduce((a, as) => a + as.micros.length, 0);
                    const text = q ? JSON.stringify(mc).toLowerCase() : "";
                    if (q && !text.includes(q)) return null;
                    const mcOpen = q ? true : !closed[mc.id];
                    return (
                      <article key={mc.id} className="ind-macro">
                        <header>
                          <button type="button" className="ind-head" onClick={() => toggle(mc.id)} aria-expanded={mcOpen}>
                            <span className={`ind-chev ${mcOpen ? "open" : ""}`}><Icon name="chevron" size={15} /></span>
                            <h4>{mc.name}</h4>
                            <em>{mcCount}</em>
                          </button>
                          <Remove what={mc.name} onClick={() => confirmRemove(`indicator "${mc.name}"`, mcCount, () => edit((t) => t.map((s) => (s.id !== sm.id ? s : { ...s, macros: s.macros.filter((m) => m.id !== mc.id) }))))} />
                        </header>

                        {mcOpen ? (
                          <div className="ind-aspects">
                            {mc.aspects.map((as) => (
                              <div key={as.id} className="ind-aspect">
                                <div className="ind-aspect-head">
                                  <span className={`dim dim-${as.dimension.toLowerCase()}`}>{as.dimension}</span>
                                  <strong>{as.name}</strong>
                                  <Remove what={as.name} onClick={() => confirmRemove(`aspect "${as.name}"`, as.micros.length, () => mapMacro(sm.id, mc.id, (m) => ({ ...m, aspects: m.aspects.filter((a) => a.id !== as.id) })))} />
                                </div>
                                <ul>
                                  {as.micros.map((mi) => (
                                    <li key={mi.id} className={q && mi.name.toLowerCase().includes(q) ? "hit" : ""}>
                                      <span>{mi.name}</span>
                                      <Remove what={mi.name} onClick={() => mapAspect(sm.id, mc.id, as.id, (a) => ({ ...a, micros: a.micros.filter((x) => x.id !== mi.id) }))} />
                                    </li>
                                  ))}
                                </ul>
                                <AddInline label="Sub-indicator" placeholder="New sub-indicator…" onAdd={(name) => mapAspect(sm.id, mc.id, as.id, (a) => ({ ...a, micros: [...a.micros, { id: uid("i"), name }] }))} />
                              </div>
                            ))}
                            <AddInline label="Aspect" placeholder="New aspect…" withDimension onAdd={(name, dimension) => mapMacro(sm.id, mc.id, (m) => ({ ...m, aspects: [...m.aspects, { id: uid("a"), name, dimension, micros: [] }] }))} />
                          </div>
                        ) : null}
                      </article>
                    );
                  })}
                  <AddInline label="Indicator" placeholder="New indicator (macro)…" onAdd={(name) => edit((t) => t.map((s) => (s.id !== sm.id ? s : { ...s, macros: [...s.macros, { id: uid("m"), name, aspects: [] }] })))} />
                </div>
              ) : null}
            </section>
          );
        })}
        <AddInline label="Sub-moment" placeholder="New sub-moment…" onAdd={(name) => edit((t) => [...t, { id: uid("s"), name, macros: [] }])} />
      </div>

      <p className="ind-note">Changes are saved in this browser. Use Export to keep a copy; Restore Excel returns to the original spreadsheet.</p>
    </div>
  );
}
