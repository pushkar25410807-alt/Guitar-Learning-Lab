import cairocffi as cairo, math, random, numpy as np
from PIL import Image, ImageFilter
W, H = 2160, 1000
rnd = random.Random(7)

def wash(base, blobs, seed=1, grain=10):
    rng = np.random.default_rng(seed)
    img = np.zeros((H, W, 3), float); img[:] = base
    yy, xx = np.mgrid[0:H, 0:W]
    for (cx, cy, r, col, a) in blobs:
        m = np.exp(-(((xx - cx) / r) ** 2 + ((yy - cy) / (r * 0.8)) ** 2))
        n = np.asarray(Image.fromarray((rng.random((H // 60 + 2, W // 60 + 2)) * 255).astype('uint8')).resize((W, H), Image.BICUBIC)).astype(float) / 255
        m = np.clip(m * (0.6 + 0.8 * n), 0, 1) * a
        img = img * (1 - m[..., None]) + np.array(col)[None, None, :] * m[..., None]
    img += rng.normal(0, grain, (H, W, 1))
    return Image.fromarray(np.clip(img, 0, 255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.2))

def to_surface(im):
    a = np.array(im.convert('RGBA'))[..., [2, 1, 0, 3]].copy()
    buf = bytearray(a.tobytes())
    s = cairo.ImageSurface.create_for_data(buf, cairo.FORMAT_ARGB32, W, H, W * 4)
    return s, buf

def from_surface(s):
    s.flush()
    a = np.frombuffer(bytes(s.get_data()), np.uint8).reshape(H, W, 4)[..., [2, 1, 0]]
    return Image.fromarray(a.copy())

def rot(cx, cy, ang, u, v): return (cx + u * math.cos(ang) - v * math.sin(ang), cy + u * math.sin(ang) + v * math.cos(ang))

def acoustic_pts(cx, cy, scale, ang):
    pts = []
    for k in range(120):
        t = 2 * math.pi * k / 120; x = math.cos(t); y = math.sin(t)
        uu = -0.02 + 0.25 * x; rad = 0.19 if uu < -0.02 else 0.19 - (uu + 0.02) * 0.2
        waist = 1 - 0.18 * math.exp(-((uu - 0.02) / 0.05) ** 2)
        pts.append(rot(cx, cy, ang, uu * scale, y * rad * waist * scale))
    return pts

def guitar(c, cx, cy, scale, ang, body, edge, alpha=1.0, lw=6):
    pts = acoustic_pts(cx, cy, scale, ang)
    c.move_to(*pts[0]); [c.line_to(*p) for p in pts[1:]]; c.close_path()
    c.set_source_rgba(*body, alpha); c.fill_preserve()
    c.set_source_rgba(*edge, alpha); c.set_line_width(lw); c.stroke()
    hx, hy = rot(cx, cy, ang, 0.08 * scale, 0); c.arc(hx, hy, 0.043 * scale, 0, 2 * math.pi); c.set_source_rgba(0.05, 0.05, 0.05, alpha); c.fill()
    c.arc(hx, hy, 0.05 * scale, 0, 2 * math.pi); c.set_line_width(0.004 * scale); c.set_source_rgba(0.8, 0.75, 0.6, alpha * 0.8); c.stroke()
    n0 = rot(cx, cy, ang, 0.20 * scale, 0); n1 = rot(cx, cy, ang, 0.53 * scale, 0)
    c.set_line_width(0.05 * scale); c.set_source_rgba(*edge, alpha); c.move_to(*n0); c.line_to(*n1); c.stroke()
    for k in range(1, 15):
        u = 0.53 - 0.645 * (1 - 2 ** (-k / 12))
        if u < 0.2: break
        a_ = rot(cx, cy, ang, u * scale, -0.025 * scale); b_ = rot(cx, cy, ang, u * scale, 0.025 * scale)
        c.set_line_width(0.003 * scale); c.set_source_rgba(0.75, 0.72, 0.65, alpha); c.move_to(*a_); c.line_to(*b_); c.stroke()
    h1 = rot(cx, cy, ang, 0.70 * scale, 0); c.set_line_width(0.075 * scale); c.set_source_rgba(*edge, alpha); c.move_to(*n1); c.line_to(*h1); c.stroke()
    c.set_line_width(max(1.2, 0.0012 * scale)); c.set_source_rgba(0.88, 0.86, 0.8, alpha * 0.9)
    for i in range(6):
        v = (i - 2.5) * 0.0085 * scale; a_ = rot(cx, cy, ang, -0.115 * scale, v); b_ = rot(cx, cy, ang, 0.68 * scale, v * 0.8); c.move_to(*a_); c.line_to(*b_); c.stroke()
    c.set_line_width(0.03 * scale); c.set_source_rgba(*edge, alpha)
    b0 = rot(cx, cy, ang, -0.115 * scale, -0.07 * scale); b1 = rot(cx, cy, ang, -0.115 * scale, 0.07 * scale); c.move_to(*b0); c.line_to(*b1); c.stroke()

def drips(c, x0, x1, y, col, n, seed):
    r = random.Random(seed)
    for i in range(n):
        x = r.uniform(x0, x1); L = r.uniform(30, 160); w = r.uniform(3, 9)
        c.set_source_rgba(*col, 0.75); c.rectangle(x, y, w, L); c.fill(); c.arc(x + w / 2, y + L, w / 2, 0, math.pi * 2); c.fill()

def save(s, name):
    im = from_surface(s); im.save(f"{name}.png"); pw = W // 3
    for i in range(3): im.crop((i * pw, 0, (i + 1) * pw, H)).save(f"{name}_{i}.png")

# A: one guitar across the three canvases on a muted sand / ochre / teal wash
s, _bA = to_surface(wash((226, 214, 192), [(500, 350, 420, (206, 160, 80), 0.45), (1150, 600, 380, (120, 150, 150), 0.25), (1700, 300, 420, (214, 176, 96), 0.4), (900, 200, 300, (240, 232, 214), 0.5)], seed=3, grain=7))
c = cairo.Context(s)
guitar(c, 420, 640, 1750, math.radians(-24), (0.2, 0.19, 0.19), (0.12, 0.11, 0.11), alpha=0.8, lw=8)
r = random.Random(4)
for i in range(70):
    c.set_source_rgba(*r.choice([(0.85, 0.62, 0.25), (0.35, 0.5, 0.5), (0.95, 0.93, 0.88)]), 0.5); c.arc(r.uniform(0, W), r.uniform(0, H), r.uniform(2, 9), 0, 6.3); c.fill()
save(s, "A_guitar_across")

# B: guitar / drum kit / grand piano in charcoal with gold drips on a pale grey wash
s, _bB = to_surface(wash((222, 222, 220), [(360, 520, 380, (196, 196, 194), 0.6), (1080, 560, 380, (190, 190, 190), 0.6), (1800, 520, 380, (198, 198, 196), 0.6)], seed=5, grain=6))
c = cairo.Context(s); ch = (0.22, 0.22, 0.23); gold = (0.83, 0.66, 0.25)
guitar(c, 300, 700, 1000, math.radians(-62), (0.27, 0.27, 0.28), ch, alpha=0.9, lw=5)
drips(c, 180, 440, 800, gold, 9, 1)
cx = 1080
c.arc(cx - 40, 640, 150, 0, 2 * math.pi); c.set_source_rgba(0.92, 0.92, 0.9, 1); c.fill_preserve(); c.set_source_rgba(*ch, 0.9); c.set_line_width(8); c.stroke()
c.arc(cx - 40, 640, 40, 0, 2 * math.pi); c.set_source_rgba(*gold, 0.6); c.fill()
for (x, y, rw, rh) in [(cx - 150, 450, 80, 55), (cx + 70, 440, 85, 60)]:
    c.save(); c.translate(x, y); c.scale(1, rh / rw); c.arc(0, 0, rw, 0, 2 * math.pi); c.restore(); c.set_source_rgba(*ch, 0.85); c.fill()
c.set_source_rgba(*ch, 0.9); c.set_line_width(5)
for (x, y, w) in [(cx - 270, 350, 140), (cx + 190, 330, 150)]:
    c.move_to(x - w / 2, y + 6); c.line_to(x + w / 2, y - 6); c.stroke(); c.move_to(x, y); c.line_to(x, 800); c.stroke()
c.move_to(cx + 240, 570); c.line_to(cx + 240, 800); c.stroke()
c.save(); c.translate(cx + 240, 570); c.scale(1, 0.4); c.arc(0, 0, 90, 0, 6.3); c.restore(); c.set_source_rgba(*ch, 0.85); c.fill()
drips(c, cx - 200, cx + 120, 785, gold, 10, 2)
px = 1800; c.set_source_rgba(*ch, 0.92)
c.move_to(px - 270, 520); c.line_to(px + 200, 520); c.curve_to(px + 290, 520, px + 270, 650, px + 170, 650); c.line_to(px - 270, 650); c.close_path(); c.fill()
c.set_line_width(8); c.move_to(px - 260, 520); c.line_to(px + 110, 320); c.stroke()
c.set_line_width(4); c.move_to(px + 40, 520); c.line_to(px + 110, 320); c.stroke()
for x in (px - 230, px + 120): c.rectangle(x, 650, 20, 170); c.fill()
c.set_source_rgba(0.95, 0.95, 0.93, 1); c.rectangle(px - 270, 600, 180, 24); c.fill()
for k in range(10): c.set_source_rgba(*ch, 1); c.rectangle(px - 265 + k * 17, 600, 8, 14); c.fill()
drips(c, px - 250, px + 180, 650, gold, 8, 3)
save(s, "B_instrument_trio")

# C: black & white close-up of a guitar top across three frames (soundhole, strings, bridge)
s, _bC = to_surface(wash((214, 208, 198), [(1080, 500, 900, (200, 192, 180), 0.5)], seed=8, grain=5).convert('L').convert('RGB'))
c = cairo.Context(s)
for k in range(0, W, 6):
    c.set_source_rgba(0.55, 0.52, 0.48, 0.08 + 0.06 * rnd.random()); c.set_line_width(1.5); c.move_to(k, 0); c.line_to(k + rnd.uniform(-4, 4), H); c.stroke()
c.move_to(760, 160); c.curve_to(1060, 150, 1120, 430, 960, 630); c.curve_to(900, 710, 800, 780, 760, 830); c.curve_to(820, 600, 820, 380, 760, 160); c.close_path(); c.set_source_rgba(0.1, 0.1, 0.1, 0.92); c.fill()
c.arc(430, 500, 250, 0, 6.3); c.set_source_rgba(0.07, 0.07, 0.07, 1); c.fill()
for rr, col in ((302, 0.18), (287, 0.82), (274, 0.18)): c.arc(430, 500, rr, 0, 6.3); c.set_line_width(8); c.set_source_rgba(col, col, col, 1); c.stroke()
c.set_source_rgba(0.12, 0.11, 0.1, 1); c.move_to(1520, 400); c.curve_to(1560, 360, 1620, 380, 1640, 420); c.line_to(1900, 420); c.curve_to(1920, 380, 1980, 360, 2010, 400)
c.line_to(2010, 600); c.curve_to(1980, 640, 1920, 620, 1900, 580); c.line_to(1640, 580); c.curve_to(1620, 620, 1560, 640, 1520, 600); c.close_path(); c.fill()
c.set_source_rgba(0.92, 0.9, 0.86, 1); c.rectangle(1600, 465, 330, 10); c.fill()
for i in range(6):
    y = 430 + i * 28; c.set_line_width(2.5 + i * 0.6); c.set_source_rgba(0.86, 0.85, 0.82, 1); c.move_to(0, y); c.line_to(1700, y); c.stroke()
    c.arc(1680, y, 9, 0, 6.3); c.set_source_rgba(0.95, 0.95, 0.93, 1); c.fill()
save(s, "C_bw_closeup")

# D: subtle: six strings flowing as sound waves across the three canvases, in the room's blue and sand
s, _bD = to_surface(wash((231, 226, 214), [(300, 300, 500, (190, 206, 218), 0.5), (1500, 700, 600, (214, 196, 166), 0.45), (1900, 200, 400, (196, 210, 222), 0.4)], seed=11, grain=5))
c = cairo.Context(s)
cols = [(0.36, 0.47, 0.56), (0.44, 0.55, 0.62), (0.78, 0.55, 0.32), (0.52, 0.6, 0.66), (0.84, 0.64, 0.4), (0.3, 0.38, 0.46)]
for i in range(6):
    c.set_line_width(5 + i * 0.8); c.set_source_rgba(*cols[i], 0.85)
    for x in range(0, W + 1, 6):
        env = math.exp(-((x - 1080) / 700) ** 2)
        y = 300 + i * 80 + 90 * env * math.sin(x / 120 + i * 0.6) * math.cos(x / 700)
        (c.move_to if x == 0 else c.line_to)(x, y)
    c.stroke()
save(s, "D_string_waves")
print("ok")
