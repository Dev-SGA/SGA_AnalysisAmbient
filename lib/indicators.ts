import raw from "@/data/indicators.json";

export type Dimension = "Cognitivo" | "Motor";
export type Micro = { id: string; name: string };
export type Aspect = { id: string; name: string; dimension: Dimension; micros: Micro[] };
export type Macro = { id: string; name: string; aspects: Aspect[] };
export type Submoment = { id: string; name: string; macros: Macro[] };
export type PositionTree = Submoment[];
export type IndicatorTrees = Record<string, PositionTree>;

export const POSITIONS = raw.positions.map((p) => ({ key: p.key, name: p.name }));
export const GUIDE = raw.guide as string[][];

let counter = 0;
export const uid = (prefix = "n") => `${prefix}${Date.now().toString(36)}${(counter++).toString(36)}${Math.random().toString(36).slice(2, 5)}`;

function buildTree(posKey: string, rows: { submoment: string; macro: string; dimension: string; aspect: string; micro: string }[]): PositionTree {
  const tree: PositionTree = [];
  for (const r of rows) {
    let sm = tree.find((s) => s.name === r.submoment);
    if (!sm) tree.push((sm = { id: uid(`${posKey}-s`), name: r.submoment, macros: [] }));
    let mc = sm.macros.find((m) => m.name === r.macro);
    if (!mc) sm.macros.push((mc = { id: uid(`${posKey}-m`), name: r.macro, aspects: [] }));
    let as = mc.aspects.find((a) => a.name === r.aspect && a.dimension === r.dimension);
    if (!as) mc.aspects.push((as = { id: uid(`${posKey}-a`), name: r.aspect, dimension: r.dimension as Dimension, micros: [] }));
    as.micros.push({ id: uid(`${posKey}-i`), name: r.micro });
  }
  return tree;
}

export function baselineTrees(): IndicatorTrees {
  return Object.fromEntries(raw.positions.map((p) => [p.key, buildTree(p.key, p.rows)]));
}

export function countMicros(tree: PositionTree) {
  return tree.reduce((n, s) => n + s.macros.reduce((m, mc) => m + mc.aspects.reduce((a, as) => a + as.micros.length, 0), 0), 0);
}
