#!/usr/bin/env python3
"""Draw the bowline schematics (loose and tight) as SVG.

One rope, walked from the standing part (top edge) to the working end.
Crossings are found by sampling the path; which strand is on top is set
by the RULES table below, keyed by the two named parts that cross.
Usage: python3 schematic.py loose|tight [--notes] > out.svg
"""
import math, sys

def line(p, q):
    return (p, (p[0] + (q[0]-p[0])/3, p[1] + (q[1]-p[1])/3), (p[0] + 2*(q[0]-p[0])/3, p[1] + 2*(q[1]-p[1])/3), q)

def build(parts):
    """parts: list of (name, [segments]); a segment is ('L', q) or ('C', c1, c2, q)."""
    out, cur = [], None
    for name, segs in parts:
        for s in segs:
            if s[0] == 'M':
                cur = s[1]; continue
            if s[0] == 'L':
                b = line(cur, s[1])
            else:
                b = (cur, s[1], s[2], s[3])
            out.append((name, b)); cur = b[3]
    return out

def bez(b, t):
    (x0,y0),(x1,y1),(x2,y2),(x3,y3) = b
    u = 1-t
    return (u*u*u*x0 + 3*u*u*t*x1 + 3*u*t*t*x2 + t*t*t*x3,
            u*u*u*y0 + 3*u*u*t*y1 + 3*u*t*t*y2 + t*t*t*y3)

def sample(beziers, n=60):
    pts, names = [], []
    for name, b in beziers:
        for i in range(n):
            pts.append(bez(b, i/n)); names.append(name)
    pts.append(beziers[-1][1][3]); names.append(beziers[-1][0])
    return pts, names

def seg_int(p, q, r, s):
    d = (q[0]-p[0])*(s[1]-r[1]) - (q[1]-p[1])*(s[0]-r[0])
    if abs(d) < 1e-9: return None
    t = ((r[0]-p[0])*(s[1]-r[1]) - (r[1]-p[1])*(s[0]-r[0])) / d
    u = ((r[0]-p[0])*(q[1]-p[1]) - (r[1]-p[1])*(q[0]-p[0])) / d
    if 0 <= t < 1 and 0 <= u < 1:
        return t, u
    return None

def crossings(pts):
    res = []
    n = len(pts) - 1
    for i in range(n):
        for j in range(i + 6, n):
            r = seg_int(pts[i], pts[i+1], pts[j], pts[j+1])
            if r:
                x = pts[i][0] + r[0]*(pts[i+1][0]-pts[i][0]); y = pts[i][1] + r[0]*(pts[i+1][1]-pts[i][1])
                res.append((i, j, (x, y)))
    return res

def poly_piece(pts, idx, half):
    """Points of the polyline within `half` px of arc length either side of index idx."""
    def walk(step):
        acc, k, out = 0.0, idx, []
        while 0 <= k + step < len(pts) and acc < half:
            a, b = pts[k], pts[k+step]
            acc += math.dist(a, b); k += step; out.append(b)
        return out
    back = walk(-1)[::-1]
    return back + [pts[idx]] + walk(1)

def d_of(points):
    return "M " + " L ".join(f"{x:.1f} {y:.1f}" for x, y in points)

# Which part is on top where two parts cross. Keys are unordered pairs.
RULES = {
    frozenset(["sp", "ringT"]): "ringT",      # working side lies ON the standing part (the small loop)
    frozenset(["sp", "collarTop"]): "sp",     # end goes BEHIND the standing part
    frozenset(["sp", "collarBot"]): "collarBot",  # ...and comes back IN FRONT of it
    frozenset(["ringB", "up"]): "ringB",      # end comes UP through the loop: under the near side...
    frozenset(["ringT", "up"]): "up",         # ...over the far side
    frozenset(["ringT", "tail"]): "tail",     # back DOWN through the loop: over the far side...
    frozenset(["ringB", "tail"]): "ringB",    # ...under the near side
}

def geometry(state):
    if state == "loose":
        return [
            ("sp",   [('M', (700, -20)), ('C', (690, 200), (712, 520), (700, 930))]),
            ("ringB",[('C', (698, 1000), (740, 1050), (810, 1066)),
                      ('C', (900, 1086), (990, 1062), (1018, 990)),
                      ('C', (1044, 920), (1012, 842), (942, 810))]),
            ("ringT",[('C', (872, 778), (780, 798), (730, 850)),
                      ('C', (700, 880), (668, 924), (640, 985))]),
            ("l1",   [('C', (592, 1090), (548, 1240), (556, 1380)),
                      ('C', (566, 1560), (660, 1720), (790, 1722))]),
            ("up",   [('C', (930, 1724), (952, 1560), (930, 1420)),
                      ('C', (910, 1300), (902, 1200), (902, 1100)),
                      ('L', (902, 620)),
                      ('C', (902, 560), (880, 530), (840, 530))]),
            ("collarTop", [('L', (620, 530))]),
            ("collarU",   [('C', (560, 530), (548, 568), (548, 595)),
                           ('C', (548, 625), (566, 650), (620, 650))]),
            ("collarBot", [('L', (760, 650))]),
            ("tail", [('C', (792, 650), (806, 672), (806, 712)),
                      ('L', (806, 1150)),
                      ('C', (806, 1200), (800, 1240), (790, 1280))]),
        ]
    # tight: same route, slack removed
    return [
        ("sp",   [('M', (700, -20)), ('C', (696, 300), (704, 600), (700, 945))]),
        ("ringB",[('C', (700, 990), (730, 1020), (780, 1026)),
                  ('C', (840, 1032), (900, 1020), (915, 970)),
                  ('C', (930, 915), (905, 872), (860, 862))]),
        ("ringT",[('C', (810, 852), (750, 860), (722, 880)),
                  ('C', (700, 896), (684, 920), (672, 950))]),
        ("l1",   [('C', (636, 1060), (590, 1250), (610, 1420)),
                  ('C', (630, 1590), (700, 1700), (775, 1702))]),
        ("up",   [('C', (850, 1704), (875, 1590), (866, 1420)),
                  ('C', (858, 1250), (846, 1100), (845, 1000)),
                  ('L', (845, 760)),
                  ('C', (845, 724), (830, 706), (805, 706))]),
        ("collarTop", [('L', (668, 706))]),
        ("collarU",   [('C', (640, 706), (628, 722), (628, 740)),
                       ('C', (628, 758), (640, 774), (668, 774))]),
        ("collarBot", [('L', (735, 774))]),
        ("tail", [('C', (760, 774), (768, 790), (768, 815)),
                  ('L', (768, 1090)),
                  ('C', (768, 1130), (764, 1160), (758, 1190))]),
    ]

def render(state, notes, stop=None):
    parts = geometry(state)
    if stop:  # cut the walk short for a step drawing: stop = (part name, keep segments of it)
        name, keep = stop
        cut = []
        for n, segs in parts:
            if n == name:
                cut.append((n, segs[:keep])); break
            cut.append((n, segs))
        parts = cut
    bz = build(parts)
    pts, names = sample(bz)
    xs = crossings(pts)
    W, H = 1500, 2000
    sw = 12 if state == "loose" else 26
    gap = sw + 26 if state == "loose" else sw + 18
    half = 34 if state == "loose" else 30
    col = "#c0392b"
    o = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">',
         f'<rect width="{W}" height="{H}" fill="#fff"/>']
    full = d_of(pts)
    o.append(f'<path d="{full}" stroke="{col}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>')
    report = []
    for i, j, (x, y) in xs:
        a, b = names[i], names[j]
        key = frozenset([a, b])
        if key not in RULES:
            raise SystemExit(f"no rule for crossing {a} x {b} at {x:.0f},{y:.0f}")
        over = RULES[key]
        idx = i if a == over else j
        piece = d_of(poly_piece(pts, idx, half + 40))
        cid = f"c{len(report)}"
        o.append(f'<clipPath id="{cid}"><circle cx="{x:.1f}" cy="{y:.1f}" r="{half}"/></clipPath>')
        o.append(f'<g clip-path="url(#{cid})"><path d="{piece}" stroke="#fff" stroke-width="{gap}" stroke-linejoin="round" fill="none"/>'
                 f'<path d="{piece}" stroke="{col}" stroke-width="{sw}" stroke-linejoin="round" fill="none"/></g>')
        report.append(f"{a} x {b} at ({x:.0f},{y:.0f}): {over} on top")
    # whipped end mark: a short dark band at the working end (only if the walk was not cut mid-air)
    if notes:
        o.append(NOTES)
    o.append("</svg>")
    sys.stderr.write("\n".join(report) + f"\n{len(xs)} crossings\n")
    return "\n".join(o)

HAND = 'font-family="Bradley Hand, Marker Felt, Comic Sans MS, sans-serif" font-size="34" fill="#6b6b6b"'
DASH = 'stroke="#9a9a9a" stroke-width="3" stroke-dasharray="8 7"'
NOTES = f'''
<text x="750" y="1890" font-family="Helvetica, Arial, sans-serif" font-size="40" font-weight="700" fill="#555" text-anchor="middle">CROSSINGS DIAGRAM. NOT THE SHAPE.</text>
<text x="750" y="1940" font-family="Helvetica, Arial, sans-serif" font-size="27" fill="#666" text-anchor="middle">One rope. Only what crosses what, and which is on top, is true here.</text>
<text x="80" y="300" {HAND}>standing part: runs off the top</text>
<text x="80" y="340" {HAND}>in a slow gentle curve</text>
<line x1="320" y1="352" x2="690" y2="380" {DASH}/>
<text x="1000" y="440" {HAND}>end goes BEHIND</text>
<text x="1000" y="480" {HAND}>the standing part here...</text>
<line x1="1000" y1="455" x2="712" y2="524" {DASH}/>
<text x="80" y="760" {HAND}>...and comes back</text>
<text x="80" y="800" {HAND}>IN FRONT of it here</text>
<line x1="300" y1="770" x2="690" y2="660" {DASH}/>
<text x="80" y="560" {HAND}>one snug round bend</text>
<text x="80" y="600" {HAND}>round the standing part</text>
<line x1="300" y1="575" x2="540" y2="590" {DASH}/>
<text x="1080" y="1150" {HAND}>small loop: round,</text>
<text x="1080" y="1190" {HAND}>a little lopsided</text>
<line x1="1080" y1="1130" x2="1030" y2="1000" {DASH}/>
<text x="80" y="940" {HAND}>rope from the small loop</text>
<text x="80" y="980" {HAND}>lies ON TOP of the</text>
<text x="80" y="1020" {HAND}>standing part here</text>
<line x1="380" y1="950" x2="690" y2="890" {DASH}/>
<text x="1000" y="1460" {HAND}>big loop: a long relaxed</text>
<text x="1000" y="1500" {HAND}>teardrop, not a neat U</text>
<line x1="1000" y1="1480" x2="945" y2="1500" {DASH}/>
<text x="140" y="1360" {HAND}>end finishes INSIDE</text>
<text x="140" y="1400" {HAND}>the big loop, beside</text>
<text x="140" y="1440" {HAND}>the rope it came up</text>
<line x1="420" y1="1360" x2="790" y2="1270" {DASH}/>
'''

if __name__ == "__main__":
    state = sys.argv[1]
    notes = "--notes" in sys.argv
    stop = None
    for a in sys.argv:
        if a.startswith("--stop="):
            n, k = a[7:].split(":"); stop = (n, int(k))
    print(render(state, notes, stop))
