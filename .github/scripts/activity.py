"""Redraws assets/activity-{dark,light}.svg. Usage: python3 activity.py contrib.json"""
import datetime as dt
import json
import sys
from html import escape
from pathlib import Path

OUT = Path(__file__).resolve().parents[2] / "assets"
W = 840
T = {
 "dark":  dict(fg="#f0f6fc", mut="#9198a1", line="#30363d", card="#0d1117", lv=["#1b1f26","#5a1a1f","#97242b","#dc3b40","#ff7b72"]),
 "light": dict(fg="#1f2328", mut="#59636e", line="#d1d9e0", card="#ffffff", lv=["#ebedf0","#ffc4be","#f28b85","#d6383c","#8f1420"]),
}

GREEN = {"dark": ["#0f3d22","#16682f","#2ea043","#6fdd82"], "light": ["#b4ebc0","#5fc97a","#1f8a3d","#0d4a20"]}
for mode in T: T[mode]["lv"][1:] = GREEN[mode]

MONO = "ui-monospace,SFMono-Regular,'SF Mono',Menlo,Consolas,'Liberation Mono',monospace"

def svg(name, h, body, t, label, css="", w=W):
    empty = t["lv"][0]
    base = f"""text{{font-family:{MONO};font-size:14px;fill:{t['fg']}}}.m{{fill:{t['mut']}}}.b{{font-weight:700}}.s{{font-size:12px}}
@keyframes on{{from{{fill:{empty}}}}}@keyframes in{{from{{opacity:0}}}}
.c{{animation:on .5s ease-out backwards}}.f{{animation:in .5s ease-out backwards}}{css}
@media (prefers-reduced-motion:reduce){{*{{animation:none!important}}}}"""
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" role="img" aria-label="{escape(label)}"><title>{escape(label)}</title><style>{base}</style>{body}</svg>\n'

def cell(x, y, s, fill, delay=None, cls="c"):
    a = f' class="{cls}" style="animation-delay:{delay:.2f}s"' if delay is not None else ""
    return f'<rect x="{x:g}" y="{y:g}" width="{s}" height="{s}" rx="2.5" fill="{fill}"{a}/>'

def text(x, y, s, cls="", delay=None, extra=""):
    st = f' style="animation-delay:{delay:.2f}s"' if delay is not None else ""
    return f'<text x="{x:g}" y="{y:g}" class="{cls}{" f" if delay is not None else ""}"{st}{extra}>{escape(s)}</text>'

def head(t, title, cmd):
    return cell(16, 13, 12, t["lv"][3]) + f'<text x="38" y="24" class="b" style="font-size:16px">{title}<tspan class="m s" dx="12" style="font-weight:400">{escape(cmd)}</tspan></text>'

def activity(t, weeks):
    days = [d for w in weeks for d in w["contributionDays"]]
    nz = sorted(d["contributionCount"] for d in days if d["contributionCount"])
    q = [nz[int(len(nz)*f)] for f in (.25,.5,.75)]
    b, last = [head(t, "activity", "git log --since=1.year")], None
    for r, n in ((1,"Mon"),(3,"Wed"),(5,"Fri")): b.append(text(16, 62+r*14.6+10, n, "m s"))
    for c, w in enumerate(weeks):
        x = 50 + c*14.65
        m = dt.date.fromisoformat(w["contributionDays"][0]["date"])
        if m.month != last:
            if (last is not None or m.day <= 14) and c < 51: b.append(text(x, 54, m.strftime("%b"), "m s"))
            last = m.month
        for d in w["contributionDays"]:
            n = d["contributionCount"]; l = 0 if not n else 1 + sum(n > v for v in q)
            b.append(cell(x, 62 + d["weekday"]*14.6, 12, t["lv"][l], .1 + c*.035 if l else None))
    run = best = 0
    for d in days:
        run = run+1 if d["contributionCount"] else 0; best = max(best, run)
    s = f"{len(nz)} active days in the last year, longest streak {best} days"
    b.append(text(50, 186, s, "m"))
    x = 824 - 5*16 - 34
    b.append(text(x-8, 186, "Less", "m s", None, ' text-anchor="end"'))
    for i, f in enumerate(t["lv"]): b.append(cell(x + i*16, 176, 12, f))
    b.append(text(824, 186, "More", "m s", None, ' text-anchor="end"'))
    print(s, "quartiles", q)
    return svg("activity", 198, "".join(b), t, s)

data = json.load(open(sys.argv[1]))
weeks = data["data"]["user"]["contributionsCollection"]["contributionCalendar"]["weeks"]
if sum(d["contributionCount"] > 0 for w in weeks for d in w["contributionDays"]) < 4:
    sys.exit("Too little contribution data; keeping the current graph.")
for mode, t in T.items():
    (OUT / f"activity-{mode}.svg").write_text(activity(t, weeks))
