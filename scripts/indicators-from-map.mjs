// Builds data/indicators.json from the interactive map (public/references/sga-profile-scouting-map.html).
// Runs automatically before every build (npm "prebuild"), so the map and the indicator pages always match.
// To update the bank: replace the map file with the new export from the SGA Profile Map workbook.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const MAP = "public/references/sga-profile-scouting-map.html";
const ES = {
  "Centre-back": "Defensa central", "Full-back": "Lateral", "Defensive Midfielder": "Mediocentro defensivo",
  "Midfielder": "Mediocampista", "Winger": "Extremo", "Striker": "Delantero centro",
  "Builder": "Constructor", "Anticipator": "Anticipador", "Imposition": "Imposición", "Base": "Base",
  "Overlapping": "De proyección", "Infiltrator": "Infiltrador", "1v1": "1v1", "Runner / Breaker": "Corredor / Rompedor",
  "Support": "Apoyo", "Defending": "Defendiendo", "Pressing": "Presionando", "Building": "Construyendo",
  "Final Third": "Último tercio", "Cognitive": "Cognitivo", "Motor": "Motor",
};

const slug = (s) => s.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const t = (n) => {
  const d = { en: n.en.trim(), pt: (n.pt || n.en).trim() };
  if (ES[d.en]) d.es = ES[d.en];
  return d;
};

function readJsonVar(src, name) {
  const start = src.indexOf(`var ${name} = `) + `var ${name} = `.length;
  let depth = 0, inStr = false, esc = false;
  for (let i = start; i < src.length; i++) {
    const c = src[i];
    if (inStr) { if (esc) esc = false; else if (c === "\\") esc = true; else if (c === '"') inStr = false; continue; }
    if (c === '"') inStr = true;
    else if (c === "[" || c === "{") depth++;
    else if (c === "]" || c === "}") { depth--; if (depth === 0) return JSON.parse(src.slice(start, i + 1)); }
  }
  throw new Error(`Could not read ${name} from ${MAP}`);
}

const data = readJsonVar(readFileSync(MAP, "utf8"), "DATA");
const kids = (n, k) => (n.c || []).filter((c) => c.k === k);

const positions = data.map((pos) => {
  const unique = new Set();
  const profiles = kids(pos, "profile").map((pr) => ({
    key: slug(pr.en), name: t(pr),
    moments: kids(pr, "sub").map((sm) => ({
      key: slug(sm.en), name: t(sm),
      indicators: kids(sm, "macro").map((mc) => ({
        key: slug(mc.en), name: t(mc),
        aspects: kids(mc, "dim").flatMap((dim) => kids(dim, "aspect").map((as) => {
          const items = kids(as, "micro").map(t);
          items.forEach((it) => unique.add([sm.en, mc.en, dim.en, as.en, it.en].join("|")));
          return { key: slug(`${dim.en}-${as.en}`), dimension: t(dim), name: t(as), items };
        })),
      })),
    })),
  }));
  const diff = kids(pos, "diff")[0];
  return { key: slug(pos.en), name: t(pos), differential: diff ? (diff.c || []).map(t) : [], profiles, uniqueCount: unique.size };
});

mkdirSync("data", { recursive: true });
writeFileSync("data/indicators.json", JSON.stringify({ source: "SGA_Profile_Map_1_Filtered.xlsx", positions }));
console.log(`indicators: ${positions.length} positions, ${positions.reduce((n, p) => n + p.uniqueCount, 0)} unique sub-indicators`);
