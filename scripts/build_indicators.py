import json, sys, openpyxl
SRC = sys.argv[1]
OUT = sys.argv[2]
wb = openpyxl.load_workbook(SRC, data_only=True)
KEYS = {"Zagueiro": "zagueiro", "Lateral": "lateral", "Volante": "volante", "Meia": "meia", "Extremo (Ponta)": "extremo", "Centroavante": "centroavante"}
positions = []
for name, key in KEYS.items():
    ws = wb[name]
    rows, last = [], ["", "", "", "", ""]
    for r in ws.iter_rows(min_row=7, max_col=6, values_only=True):
        if not isinstance(r[0], (int, float)): continue
        cur = [str(c).strip() if c else "" for c in r[1:6]]
        cur = [c or last[i] for i, c in enumerate(cur)]
        last = cur
        rows.append(dict(zip(["submoment", "macro", "dimension", "aspect", "micro"], cur)))
    positions.append({"key": key, "name": name.replace(" (Ponta)", ""), "rows": rows})
guide = [[str(c) for c in r if c] for r in wb["Como usar"].iter_rows(min_row=6, max_col=2, values_only=True) if any(r)]
json.dump({"positions": positions, "guide": guide}, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print({p["key"]: len(p["rows"]) for p in positions})
