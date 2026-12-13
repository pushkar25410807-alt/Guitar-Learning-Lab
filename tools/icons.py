"""Draws the app icons (soundhole with a rosette, six strings, a Sa dot and an eighth note) in the Calm colours."""
import math, os, cairocffi as cairo
OUT = os.path.join(os.path.dirname(__file__), "..", "icons")
os.makedirs(OUT, exist_ok=True)

def hexc(h): h = h.lstrip("#"); return tuple(int(h[i:i+2], 16) / 255 for i in (0, 2, 4))

def draw(size, path, maskable=False):
    s = cairo.ImageSurface(cairo.FORMAT_ARGB32, size, size); c = cairo.Context(s)
    c.scale(size / 512, size / 512)
    g = cairo.LinearGradient(0, 0, 512, 512); g.add_color_stop_rgb(0, *hexc("#2A7BF4")); g.add_color_stop_rgb(1, *hexc("#1A57C2"))
    c.rectangle(0, 0, 512, 512); c.set_source(g); c.fill()
    k = 0.78 if maskable else 1.0
    c.translate(256, 256); c.scale(k, k); c.translate(-256, -256)
    cx, cy = 256, 262
    # rosette: dotted ring and two thin rings
    c.set_source_rgba(1, 1, 1, 0.35); c.set_line_width(5)
    for r in (176, 150):
        c.arc(cx, cy, r, 0, 2 * math.pi); c.stroke()
    c.set_source_rgba(1, 1, 1, 0.55)
    for i in range(40):
        a = i / 40 * 2 * math.pi; c.arc(cx + 163 * math.cos(a), cy + 163 * math.sin(a), 4.2, 0, 2 * math.pi); c.fill()
    # soundhole
    c.arc(cx, cy, 128, 0, 2 * math.pi); c.set_source_rgb(*hexc("#16181D")); c.fill()
    # strings
    c.set_source_rgba(1, 1, 1, 0.92)
    for i in range(6):
        x = cx - 70 + i * 28; c.set_line_width(2.2 + (5 - i) * 0.55); c.move_to(x, 40); c.line_to(x, 472); c.stroke()
    # Sa dot (root orange) on a string
    c.arc(cx - 14, cy + 40, 22, 0, 2 * math.pi); c.set_source_rgb(*hexc("#F2A93B")); c.fill()
    # eighth note, upper right
    c.set_source_rgb(1, 1, 1)
    c.save(); c.translate(372, 150); c.rotate(-0.35); c.scale(1.35, 1); c.arc(0, 0, 22, 0, 2 * math.pi); c.restore(); c.fill()
    c.rectangle(389, 42, 9, 104); c.fill()
    c.move_to(398, 42); c.curve_to(430, 70, 448, 92, 430, 132); c.curve_to(440, 100, 420, 82, 398, 76); c.close_path(); c.fill()
    s.write_to_png(path)

draw(180, os.path.join(OUT, "apple-touch-icon.png"))
draw(192, os.path.join(OUT, "icon-192.png"))
draw(512, os.path.join(OUT, "icon-512.png"))
draw(512, os.path.join(OUT, "icon-maskable-512.png"), maskable=True)
draw(32, os.path.join(OUT, "favicon-32.png"))
print("icons written")
