import cairocffi as cairo, math, sys
def guitar(ctx, cx, cy, s, ink, lw):
    # original acoustic guitar line drawing, vertical, body at bottom
    ctx.set_source_rgba(*ink); ctx.set_line_width(lw * s)
    ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s)
    # body (two bouts + waist) via bezier
    ctx.move_to(0, -60)
    ctx.curve_to(70, -62, 78, -10, 52, 12); ctx.curve_to(38, 24, 40, 32, 62, 52)
    ctx.curve_to(100, 88, 80, 165, 0, 168); ctx.curve_to(-80, 165, -100, 88, -62, 52)
    ctx.curve_to(-40, 32, -38, 24, -52, 12); ctx.curve_to(-78, -10, -70, -62, 0, -60); ctx.close_path(); ctx.stroke()
    ctx.arc(0, 32, 22, 0, 2 * math.pi); ctx.stroke()                       # soundhole
    ctx.arc(0, 32, 27, 0, 2 * math.pi); ctx.set_line_width(lw * 0.5); ctx.stroke(); ctx.set_line_width(lw)
    ctx.rectangle(-22, 110, 44, 9); ctx.stroke()                            # bridge
    ctx.rectangle(-9, -230, 18, 172); ctx.stroke()                          # neck
    for k in range(1, 11):
        y = -58 - 172 * (1 - 2 ** (-k / 12)) * 1.6
        if y < -228: break
        ctx.move_to(-9, y); ctx.line_to(9, y); ctx.set_line_width(lw * 0.45); ctx.stroke()
    ctx.set_line_width(lw)
    ctx.move_to(-11, -230); ctx.line_to(-14, -290); ctx.curve_to(-14, -300, 14, -300, 14, -290); ctx.line_to(11, -230); ctx.stroke()  # headstock
    for k in range(3):
        for sg in (-1, 1):
            ctx.arc(sg * 19, -244 - k * 15, 3.2, 0, 2 * math.pi); ctx.fill()
    ctx.set_line_width(lw * 0.35)
    for k in range(6):
        x = -6 + k * 2.4; ctx.move_to(x, -232); ctx.line_to(x, 114); ctx.stroke()
    ctx.restore()
def note(ctx, x, y, s, ink, double=False):
    ctx.set_source_rgba(*ink); ctx.save(); ctx.translate(x, y); ctx.scale(s, s)
    ctx.save(); ctx.rotate(-0.35); ctx.scale(1.35, 1); ctx.arc(0, 0, 7, 0, 2 * math.pi); ctx.restore(); ctx.fill()
    ctx.set_line_width(4.5); ctx.move_to(8, -2); ctx.line_to(8, -44); ctx.stroke()
    if double:
        ctx.save(); ctx.translate(34, -10); ctx.rotate(-0.35); ctx.scale(1.35, 1); ctx.arc(0, 0, 7, 0, 2 * math.pi); ctx.restore(); ctx.fill()
        ctx.move_to(42, -12); ctx.line_to(42, -54); ctx.stroke(); ctx.set_line_width(6); ctx.move_to(8, -44); ctx.line_to(42, -54); ctx.stroke()
    else:
        ctx.move_to(8, -44); ctx.curve_to(20, -34, 26, -26, 18, -12); ctx.stroke()
    ctx.restore()
def art(path, style, ink=(0.25, 0.25, 0.27, 1)):
    S = 1024; surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, S, S); ctx = cairo.Context(surf)
    ctx.set_line_cap(cairo.LINE_CAP_ROUND); ctx.set_line_join(cairo.LINE_JOIN_ROUND)
    if style == "sketch":
        ctx.save(); ctx.translate(512, 560); ctx.rotate(math.radians(-18)); guitar(ctx, 0, -60, 1.55, ink, 6.5); ctx.restore()
        note(ctx, 250, 330, 1.6, ink); note(ctx, 700, 240, 1.4, ink, True); note(ctx, 760, 520, 1.2, ink)
        for k in range(5):   # stave sweeping behind
            ctx.set_line_width(4.5); ctx.move_to(90, 760 + k * 18); ctx.curve_to(350, 690 + k * 18, 650, 860 + k * 18, 940, 770 + k * 18); ctx.stroke()
    elif style == "badge":
        ctx.set_line_width(14); ctx.arc(512, 470, 330, 0, 2 * math.pi); ctx.stroke()
        ctx.set_line_width(6); ctx.arc(512, 470, 300, 0, 2 * math.pi); ctx.stroke()
        guitar(ctx, 512, 520, 1.05, ink, 8.5)
        ctx.select_font_face("DejaVu Sans", cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD); ctx.set_font_size(86)
        for t, y in (("PLAY", 900), ):
            e = ctx.text_extents(t); ctx.move_to(512 - e[4] / 2, y); ctx.show_text(t)
        ctx.set_font_size(44); t = "EVERY DAY"; e = ctx.text_extents(t); ctx.move_to(512 - e[4] / 2, 965); ctx.show_text(t)
    elif style == "strings":
        # six strings running down, with a pick
        for k in range(6):
            ctx.set_line_width(5 + k * 1.8); x = 380 + k * 52; ctx.move_to(x, 80); ctx.line_to(x, 940); ctx.stroke()
        ctx.save(); ctx.translate(560, 560); ctx.rotate(0.3)
        ctx.move_to(0, -95); ctx.curve_to(90, -95, 95, -40, 0, 110); ctx.curve_to(-95, -40, -90, -95, 0, -95); ctx.close_path()
        ctx.set_source_rgba(1, 1, 1, 1); ctx.fill_preserve(); ctx.set_source_rgba(*ink); ctx.set_line_width(6); ctx.stroke(); ctx.restore()
    surf.write_to_png(path)
for st in ("sketch", "badge", "strings"):
    art(f"/tmp/av/tees/{st}.png", st)
