"""Builds data/indicators.json from the SGA Profile Map workbook.

Usage:  python3 scripts/build_indicators.py data/source/SGA_Profile_Map_1_Filtered.xlsx
Re-run whenever the workbook changes, then commit the new JSON.
Structure: Position -> Profile -> Sub-moment -> Indicator -> Dimension -> Aspect -> Sub-indicator.
"""
import json, re, sys, unicodedata
import openpyxl

# Spanish for the small fixed vocabulary. Indicator text in Spanish is added later (falls back to English).
ES = {
    "Centre-back": "Defensa central", "Full-back": "Lateral", "Defensive Midfielder": "Mediocentro defensivo",
    "Midfielder": "Mediocampista", "Winger": "Extremo", "Striker": "Delantero centro",
    "Builder": "Constructor", "Anticipator": "Anticipador", "Imposition": "Imposición", "Base": "Base",
    "Overlapping": "De proyección", "Infiltrator": "Infiltrador", "1v1": "1v1", "Runner / Breaker": "Corredor / Rompedor",
    "Support": "Apoyo", "Defending": "Defendiendo", "Pressing": "Presionando", "Building": "Construyendo",
    "Final Third": "Último tercio", "Cognitive": "Cognitivo", "Motor": "Motor",
}
POS_PT = {}

def slug(s):
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")

def t(en, pt):
    d = {"en": en.strip(), "pt": (pt or en).strip()}
    if en.strip() in ES: d["es"] = ES[en.strip()]
    return d

def main(path):
    wb = openpyxl.load_workbook(path, data_only=True)
    diff = {}
    for r in wb["Differential"].iter_rows(min_row=6, values_only=True):
        if r[0]:
            diff.setdefault(r[0].strip(), []).append(t(r[1], r[3]))
            POS_PT[r[0].strip()] = r[2].strip()
    positions = []
    for ws in wb.worksheets[3:]:
        name = ws.title.strip()
        pos = {"key": slug(name), "name": t(name, POS_PT.get(name, name)), "differential": diff.get(name, []), "profiles": []}
        prof_idx = {}
        unique = set()
        for r in ws.iter_rows(min_row=6, values_only=True):
            if not r[0]:
                continue
            en = [str(x).strip() for x in r[:6]]
            pt = [str(x).strip() if x else "" for x in r[6:12]]
            p = prof_idx.get(en[0])
            if p is None:
                p = {"key": slug(en[0]), "name": t(en[0], pt[0]), "moments": []}
                prof_idx[en[0]] = p
                pos["profiles"].append(p)
            def child(lst, key_en, key_pt, extra=None):
                for c in lst:
                    if c["name"]["en"] == key_en: return c
                c = {"key": slug(key_en), "name": t(key_en, key_pt)}
                c.update(extra or {})
                lst.append(c); return c
            sm = child(p["moments"], en[1], pt[1], {"indicators": []})
            mc = child(sm["indicators"], en[2], pt[2], {"aspects": []})
            asp = None
            for a in mc["aspects"]:
                if a["name"]["en"] == en[4] and a["dimension"]["en"] == en[3]: asp = a
            if asp is None:
                asp = {"key": slug(en[3] + "-" + en[4]), "dimension": t(en[3], pt[3]), "name": t(en[4], pt[4]), "items": []}
                mc["aspects"].append(asp)
            asp["items"].append(t(en[5], pt[5]))
            unique.add((en[1], en[2], en[3], en[4], en[5]))
        pos["uniqueCount"] = len(unique)
        positions.append(pos)
    out = {"source": path.split("/")[-1], "positions": positions}
    json.dump(out, open("data/indicators.json", "w"), ensure_ascii=False, separators=(",", ":"))
    print("positions", len(positions), "unique", sum(p["uniqueCount"] for p in positions))

if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "data/source/SGA_Profile_Map_1_Filtered.xlsx")
