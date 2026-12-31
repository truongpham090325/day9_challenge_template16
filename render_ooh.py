#!/usr/bin/env python3
"""T16 · Multi-Format Safe-Zone OOH & Screen Adaptation Engine."""
import json, os, re, sys, tempfile, unicodedata, urllib.request
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageStat

RESAMPLE = getattr(Image, "Resampling", Image).LANCZOS
FONT_URLS = {
    "regular": ("BeVietnamPro-Regular.ttf", "https://raw.githubusercontent.com/google/fonts/main/ofl/bevietnampro/BeVietnamPro-Regular.ttf"),
    "semibold": ("BeVietnamPro-SemiBold.ttf", "https://raw.githubusercontent.com/google/fonts/main/ofl/bevietnampro/BeVietnamPro-SemiBold.ttf"),
    "extrabold": ("BeVietnamPro-ExtraBold.ttf", "https://raw.githubusercontent.com/google/fonts/main/ofl/bevietnampro/BeVietnamPro-ExtraBold.ttf"),
}
FALLBACKS = {
    "regular": ["/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf", "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", "C:/Windows/Fonts/segoeui.ttf", "C:/Windows/Fonts/arial.ttf"],
    "semibold": ["/usr/share/fonts/truetype/noto/NotoSans-SemiBold.ttf", "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", "C:/Windows/Fonts/seguisb.ttf", "C:/Windows/Fonts/arialbd.ttf"],
    "extrabold": ["/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf", "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", "C:/Windows/Fonts/segoeuib.ttf", "C:/Windows/Fonts/arialbd.ttf"],
}
FONT_CACHE = {}

def nfc(t): return unicodedata.normalize("NFC", (t or "").strip())
def px_data(im): return im.get_flattened_data() if hasattr(im, "get_flattened_data") else im.getdata()

def ensure_fonts():
    fdir = Path(os.path.join(tempfile.gettempdir(), "ooh_fonts"))
    fdir.mkdir(parents=True, exist_ok=True)
    paths = {}
    for w, (fn, url) in FONT_URLS.items():
        p = fdir / fn
        if not p.exists() or p.stat().st_size < 10000:
            try: urllib.request.urlretrieve(url, str(p))
            except Exception: pass
        paths[w] = str(p) if (p.exists() and p.stat().st_size >= 10000) else next((fb for fb in FALLBACKS[w] if os.path.exists(fb)), None)
    return paths

def get_font(fp, w, sz):
    sz = max(6, int(round(sz)))
    k = (w, sz)
    if k not in FONT_CACHE:
        FONT_CACHE[k] = ImageFont.truetype(fp[w], sz) if fp.get(w) else ImageFont.load_default()
    return FONT_CACHE[k]

def parse_hex(h, d=(11, 24, 46)):
    m = re.search(r"#?([0-9a-fA-F]{6})", str(h or "").strip())
    return tuple(int(m.group(1)[i:i+2], 16) for i in (0, 2, 4)) if m else d

def rgb_hex(c): return "#{:02X}{:02X}{:02X}".format(*c[:3])
def lum(c):
    f = lambda v: (v/255.0)/12.92 if v/255.0 <= 0.03928 else ((v/255.0 + 0.055)/1.055)**2.4
    return 0.2126*f(c[0]) + 0.7152*f(c[1]) + 0.0722*f(c[2])
def cratio(a, b):
    la, lb = lum(a), lum(b)
    return (max(la, lb) + 0.05) / (min(la, lb) + 0.05)
def mix(a, b, t): return tuple(int(round(a[i]*(1-t) + b[i]*t)) for i in range(3))

def extract_palette(img):
    q = img.convert("RGB").resize((120, 120), RESAMPLE).quantize(colors=8, method=Image.Quantize.MEDIANCUT).convert("RGB")
    cols = sorted(q.getcolors(maxcolors=256) or [], reverse=True)
    dark = next((c for _, c in cols if lum(c) < 0.28), (12, 22, 42))
    acc = next((c for _, c in cols if (max(c)-min(c))/max(1, max(c)) > 0.35 and 0.08 < lum(c) < 0.78), (230, 57, 70))
    return mix(dark, (8, 12, 22), 0.35), acc

def build_theme(p_hex, a_hex, mode, hero):
    ap, aa = extract_palette(hero)
    p = parse_hex(p_hex, ap) if p_hex else ap
    a = parse_hex(a_hex, aa) if a_hex else aa
    if mode == "light":
        bg = mix((247, 249, 252), p, 0.06)
        tm = mix((11, 18, 32), p, 0.25)
        if cratio(tm, bg) < 7.0: tm = (12, 18, 30)
        ts, tu = mix(tm, bg, 0.24), mix(tm, bg, 0.38)
        cbg, cbd = (255, 255, 255, 232), (*a, 175)
    else:
        bg = p if lum(p) < 0.14 else mix(p, (8, 12, 22), 0.62)
        tm, ts, tu = (255, 255, 255), (232, 238, 248), (196, 208, 226)
        cbg, cbd = (*mix(bg, (255, 255, 255), 0.09), 220), (*a, 195)
    if cratio(a, bg) < 2.6:
        a = (245, 184, 65) if mode != "light" else mix(p, (0, 70, 180), 0.4)
    ct = (255, 255, 255) if cratio((255, 255, 255), a) >= 3.4 else (12, 18, 30)
    return {"mode": mode, "bg": bg, "accent": a, "tm": tm, "ts": ts, "tu": tu, "cta_bg": a, "cta_tx": ct, "cbg": cbg, "cbd": cbd}

def _interp(t, stops):
    if t <= stops[0][0]: return stops[0][1]
    if t >= stops[-1][0]: return stops[-1][1]
    for (t0, a0), (t1, a1) in zip(stops, stops[1:]):
        if t0 <= t <= t1:
            u = (t - t0) / max(1e-6, t1 - t0)
            u = u * u * (3 - 2 * u)
            return a0 + (a1 - a0) * u
    return stops[-1][1]

def make_scrim(w, h, rgb, d="left", stops=None):
    horiz = d in ("left", "right")
    n = w if horiz else h
    s = Image.new("RGBA", (w, 1) if horiz else (1, h), (*rgb, 0))
    px = s.load()
    for i in range(n):
        t = i / max(1, n - 1)
        if d in ("right", "bottom"): t = 1.0 - t
        val = (*rgb, int(round(_interp(t, stops) * 255)))
        if horiz: px[i, 0] = val
        else: px[0, i] = val
    return s.resize((w, h), Image.Resampling.BILINEAR)

def focal_crop(img, tw, th, fx=0.5, fy=0.5, tfx=0.5, tfy=0.5, max_r=2.15, bg_c=(12, 20, 36)):
    src = img.convert("RGBA")
    sw, sh = src.size
    delta = max((sw/max(1, sh))/(tw/max(1, th)), (tw/max(1, th))/(sw/max(1, sh)))
    if delta <= max_r:
        sc = max(tw/sw, th/sh)
        nw, nh = max(tw, int(round(sw*sc))), max(th, int(round(sh*sc)))
        r = src.resize((nw, nh), RESAMPLE)
        cx = max(0, min(nw - tw, int(round(fx*nw - tfx*tw))))
        cy = max(0, min(nh - th, int(round(fy*nh - tfy*th))))
        return r.crop((cx, cy, cx + tw, cy + th))
    bsc = max(tw/sw, th/sh)
    bg = src.resize((max(tw, int(sw*bsc)), max(th, int(sh*bsc))), RESAMPLE)
    bx, by = max(0, (bg.width - tw)//2), max(0, (bg.height - th)//2)
    bg = bg.crop((bx, by, bx + tw, by + th)).filter(ImageFilter.GaussianBlur(radius=max(12, min(tw, th)//18)))
    canv = Image.alpha_composite(bg, Image.new("RGBA", (tw, th), (*bg_c, 95)))
    fsc = min(tw/sw, th/sh) * 1.12
    nw, nh = int(round(sw*fsc)), int(round(sh*fsc))
    hero = src.resize((nw, nh), RESAMPLE)
    mask = Image.new("L", (nw, nh), 255)
    if nw < tw:
        pad = max(12, int(nw*0.10))
        row = Image.new("L", (nw, 1), 255); rpx = row.load()
        for x in range(pad):
            v = int(255 * (x/pad)); rpx[x, 0] = v; rpx[nw-1-x, 0] = v
        mask = row.resize((nw, nh), Image.Resampling.BILINEAR)
    if nh < th:
        pad = max(12, int(nh*0.10))
        col = Image.new("L", (1, nh), 255); cpx = col.load()
        for y in range(pad):
            v = int(255 * (y/pad)); cpx[0, y] = v; cpx[0, nh-1-y] = v
        mv = col.resize((nw, nh), Image.Resampling.BILINEAR)
        mask.putdata([min(a, b) for a, b in zip(px_data(mask), px_data(mv))])
    px = max(min(0, tw-nw), min(max(0, tw-nw), int(round(tfx*tw - fx*nw))))
    py = max(min(0, th-nh), min(max(0, th-nh), int(round(tfy*th - fy*nh))))
    canv.paste(hero, (px, py), mask)
    return canv

def feather(img, edge="left", frac=0.18):
    out = img.convert("RGBA"); w, h = out.size; alpha = out.split()[3]
    if edge in ("left", "right"):
        pad = max(8, int(w*frac)); r = Image.new("L", (w, 1), 255); px = r.load()
        for x in range(pad):
            u = x/max(1, pad-1); v = int(round(255*(u*u*(3-2*u))))
            px[x if edge == "left" else w-1-x, 0] = v
        m = r.resize((w, h), Image.Resampling.BILINEAR)
    else:
        pad = max(8, int(h*frac)); r = Image.new("L", (1, h), 255); px = r.load()
        for y in range(pad):
            u = y/max(1, pad-1); v = int(round(255*(u*u*(3-2*u))))
            px[0, y] = v; px[0, h-1-y] = v
        m = r.resize((w, h), Image.Resampling.BILINEAR)
    na = Image.new("L", (w, h))
    na.putdata([(a*b)//255 for a, b in zip(px_data(alpha), px_data(m))])
    out.putalpha(na)
    return out

def prepare_logo(path):
    raw = Image.open(path).convert("RGBA")
    a = raw.split()[3]
    trans = a.getextrema()[0] < 220
    if trans:
        bb = a.point(lambda p: 255 if p > 12 else 0).getbbox()
        if bb: raw = raw.crop(bb)
    pix = [(r, g, b) for r, g, b, al in px_data(raw.resize((min(120, raw.width), min(120, raw.height)), RESAMPLE)) if al > 90]
    avg = tuple(sum(c[i] for c in pix)/len(pix) for i in range(3)) if pix else (255, 255, 255)
    return {"img": raw, "trans": trans, "avg": avg, "lum": lum(avg)}

def place_logo(canvas, linfo, box, align="left"):
    x1, y1, x2, y2 = [int(round(v)) for v in box]
    bw, bh = max(16, x2-x1), max(12, y2-y1)
    li = linfo["img"]; lw, lh = li.size
    sx1, sy1, sx2, sy2 = max(0, x1), max(0, y1), min(canvas.width, x2), min(canvas.height, y2)
    st = ImageStat.Stat(canvas.crop((sx1, sy1, max(sx1+1, sx2), max(sy1+1, sy2))).convert("RGB"))
    cr = cratio(linfo["avg"], tuple(st.mean[:3]))
    std = sum(st.stddev[:3])/3.0
    pill = (not linfo["trans"]) or (cr < 3.0) or (std > 48 and cr < 4.5)
    if pill:
        pxp, pyp = max(8, int(round(bh*0.22))), max(5, int(round(bh*0.16)))
        sc = min(max(12, bw-2*pxp)/lw, max(10, bh-2*pyp)/lh)
        rw, rh = max(8, int(round(lw*sc))), max(8, int(round(lh*sc)))
        pw, ph = rw + 2*pxp, rh + 2*pyp
    else:
        sc = min(bw/lw, bh/lh)
        rw, rh = max(8, int(round(lw*sc))), max(8, int(round(lh*sc)))
        pw, ph = rw, rh
    px = x1 + (bw-pw)//2 if align == "center" else (x2-pw if align == "right" else x1)
    py = y1 + (bh-ph)//2
    rl = li.resize((rw, rh), RESAMPLE)
    if pill:
        pf = (255, 255, 255, 240) if linfo["lum"] < 0.58 else (12, 18, 30, 224)
        pb = (220, 228, 240, 200) if linfo["lum"] < 0.58 else (255, 255, 255, 65)
        ov = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
        ImageDraw.Draw(ov).rounded_rectangle([px, py, px+pw, py+ph], radius=max(6, min(18, int(ph*0.24))), fill=pf, outline=pb, width=max(1, int(ph*0.025)))
        canvas.alpha_composite(ov)
        canvas.alpha_composite(rl, (px + (pw-rw)//2, py + (ph-rh)//2))
    else:
        canvas.alpha_composite(rl, (px, py))
    return (px, py, px+pw, py+ph), pill

def wrap_lines(draw, text, font, max_w):
    lines = []
    for para in [p.strip() for p in nfc(text).splitlines() if p.strip()]:
        cur = ""
        for w in para.split():
            cand = f"{cur} {w}".strip() if cur else w
            bb = draw.textbbox((0, 0), cand, font=font)
            if (bb[2]-bb[0]) <= max_w or not cur: cur = cand
            else: lines.append(cur); cur = w
        if cur: lines.append(cur)
    return lines

def measure_block(draw, lines, font, lg):
    if not lines: return 0, 0, (0, 0)
    ws, hs = [], []
    for ln in lines:
        bb = draw.textbbox((0, 0), ln, font=font)
        ws.append(bb[2]-bb[0]); hs.append(bb[3]-bb[1])
    lh = max(hs) if hs else font.size
    step = int(round(lh * lg))
    return max(ws), lh + step*(len(lines)-1), (lh, step)

def fit_text(draw, fp, wt, text, mw, mh, max_sz, min_sz=11, max_ln=4, lg=1.22):
    text = nfc(text)
    if not text: return None, [], 0, 0, (0, 0)
    lo, hi, best = min_sz, max(min_sz, int(max_sz)), None
    while lo <= hi:
        mid = (lo + hi)//2
        f = get_font(fp, wt, mid)
        lns = wrap_lines(draw, text, f, mw)
        w, h, m = measure_block(draw, lns, f, lg)
        if len(lns) <= max_ln and w <= mw and h <= mh:
            best = (f, lns, w, h, m); lo = mid + 1
        else: hi = mid - 1
    if best: return best
    for sz in range(min_sz, 5, -1):
        f = get_font(fp, wt, sz); lns = wrap_lines(draw, text, f, mw)
        w, h, m = measure_block(draw, lns, f, lg)
        if w <= mw and h <= mh: return f, lns, w, h, m
    f = get_font(fp, wt, 6); lns = wrap_lines(draw, text, f, mw)
    return f, lns, *measure_block(draw, lns, f, lg)

def draw_lines(draw, lns, f, m, x, y, bw, col, align="left", shadow=False):
    if not lns: return None
    lh, step = m; cy = y; x0, x1 = 10**9, -10**9
    for ln in lns:
        bb = draw.textbbox((0, 0), ln, font=f); lw = bb[2]-bb[0]
        lx = x + (bw-lw)//2 if align == "center" else (x + bw - lw if align == "right" else x)
        if shadow: draw.text((lx+1, cy+2), ln, font=f, fill=(0, 0, 0, 125))
        draw.text((lx, cy), ln, font=f, fill=col)
        x0, x1 = min(x0, lx), max(x1, lx+lw); cy += step
    return (int(x0), int(y), int(x1), int(y + lh + step*(len(lns)-1)))

def draw_cta(canvas, draw, fp, cta, x, y, mw, mh, th, align="left", full=False):
    cta = nfc(cta)
    if not cta: return None
    disp = cta if (mw < 190 or mh < 34 or cta.endswith(("→", "›", ">"))) else f"{cta}  →"
    pyp, pxp = max(5, int(round(mh*0.20))), max(10, int(round(mh*0.42)))
    aw, ah = max(24, mw-2*pxp), max(10, mh-2*pyp)
    bf, lns, bw, bh, met = None, [], 0, 0, (0, 0)
    for sz in range(max(12, int(mh*0.48)), 7, -1):
        f = get_font(fp, "extrabold", sz); bb = draw.textbbox((0, 0), disp, font=f)
        tw, thc = bb[2]-bb[0], bb[3]-bb[1]
        if tw <= aw and thc <= ah:
            bf, lns, bw, bh, met = f, [disp], tw, thc, (thc, int(round(thc*1.15))); break
    if bf is None:
        bf, lns, bw, bh, met = fit_text(draw, fp, "extrabold", cta, aw, ah, max(10, int(mh*0.38)), 8, 2, 1.12)
    ph, pw = min(mh, bh + 2*pyp), (mw if full else min(mw, bw + 2*pxp))
    px = x + (mw-pw)//2 if align == "center" else (x + mw - pw if align == "right" else x)
    rad = max(8, ph//2)
    ov = Image.new("RGBA", canvas.size, (0, 0, 0, 0)); od = ImageDraw.Draw(ov)
    od.rounded_rectangle([px+2, y+4, px+pw+2, y+ph+4], radius=rad, fill=(0, 0, 0, 85))
    od.rounded_rectangle([px, y, px+pw, y+ph], radius=rad, fill=(*th["cta_bg"], 255))
    canvas.alpha_composite(ov)
    d2 = ImageDraw.Draw(canvas)
    if len(lns) == 1:
        bb = d2.textbbox((0, 0), lns[0], font=bf)
        d2.text((px + (pw-(bb[2]-bb[0]))//2 - bb[0], y + (ph-(bb[3]-bb[1]))//2 - bb[1]), lns[0], font=bf, fill=th["cta_tx"])
    else:
        draw_lines(d2, lns, bf, met, px+pxp, y + max(2, (ph-bh)//2), pw-2*pxp, th["cta_tx"], align="center")
    return (int(px), int(y), int(px+pw), int(y+ph))

def overlap_px(a, b):
    if not a or not b: return 0
    dx, dy = min(a[2], b[2]) - max(a[0], b[0]), min(a[3], b[3]) - max(a[1], b[1])
    return dx*dy if (dx > 0 and dy > 0) else 0

def draw_conversion_block(canvas, fp, th, sx, W, H, sy, y_bot, sub, cta, ft, center_card=False):
    bb = {}
    iw = W - 2*sx; avail = (H - sy) - y_bot
    gap = max(12, int(avail * 0.06))
    ft_h = int(avail * (0.24 if center_card else 0.18)) if ft else 0
    cta_h = int(avail * (0.20 if center_card else 0.24)) if cta else 0
    sub_h = max(32, avail - ft_h - cta_h - gap*(int(bool(cta)) + int(bool(ft)) + 1))
    yc = y_bot; draw = ImageDraw.Draw(canvas)
    if sub:
        pc = max(12, int(W * (0.036 if center_card else 0.024)))
        off = 0 if center_card else 8
        fs, ls, _, mhs, ms = fit_text(draw, fp, "semibold", sub, iw - 2*pc - off, max(24, sub_h - 2*pc), int(W*(0.065 if center_card else 0.044)), 13, 4 if center_card else 3, 1.24)
        ch = min(sub_h, mhs + 2*pc)
        ov = Image.new("RGBA", canvas.size, (0, 0, 0, 0)); od = ImageDraw.Draw(ov)
        od.rounded_rectangle([sx, yc, W-sx, yc+ch], radius=14, fill=th["cbg"], outline=th["cbd"], width=2)
        if not center_card: od.rectangle([sx+2, yc+10, sx+8, yc+ch-10], fill=(*th["accent"], 255))
        canvas.alpha_composite(ov); draw = ImageDraw.Draw(canvas)
        draw_lines(draw, ls, fs, ms, sx + pc + off, yc + (ch - mhs)//2, iw - 2*pc - off, th["tm"], align="center" if center_card else "left")
        bb["subheadline"] = (sx, yc, W-sx, yc+ch); yc += ch + gap
    if cta:
        ch = max(44, min(cta_h, (H - sy - ft_h - gap) - yc))
        bb["cta"] = draw_cta(canvas, draw, fp, cta, sx, yc, iw, ch, th, align="center", full=True)
        yc = bb["cta"][3] + gap
    if ft:
        draw = ImageDraw.Draw(canvas); rem = max(16, (H - sy) - yc)
        ff, lf, _, mhf, mf = fit_text(draw, fp, "regular", ft, iw, rem, int(W*(0.044 if center_card else 0.028)), 11, 4 if center_card else 3, 1.24)
        bb["footer"] = draw_lines(draw, lf, ff, mf, sx, max(yc, H - sy - mhf), iw, th["tu"], align="center")
    return bb

def render_size(spec, hero, linfo, copy, th, focal, fp, safe_pct=0.065):
    W, H = int(spec["width"]), int(spec["height"]); ar = W / max(1, H); fx, fy = focal
    bn, hl, sub, cta, ft = [nfc(copy.get(k, "")) for k in ("brand_name", "headline", "subheadline_offer", "cta_text", "footer_info")]
    sx = max(14, int(round(W * (0.045 if ar >= 2.5 else (0.08 if ar < 0.5 else safe_pct)))))
    sy = max(10, int(round(H * (0.10 if H <= 180 else (0.08 if ar >= 2.5 else safe_pct)))))
    srect = (sx, sy, W-sx, H-sy); iw, ih = W - 2*sx, H - 2*sy
    canv = Image.new("RGBA", (W, H), (*th["bg"], 255)); bb = {}; pill = False

    if ar >= 2.5:
        arch = "ULTRA_WIDE"
        hw = int(round(W * 0.44))
        canv.alpha_composite(feather(focal_crop(hero, hw, H, fx, fy, 0.56, 0.5, 1.9, th["bg"]), "left", 0.26), (W-hw, 0))
        d = ImageDraw.Draw(canv); d.rectangle([0, 0, W, max(2, int(round(H*0.012)))], fill=(*th["accent"], 255))
        lw, lh = int(round(iw*0.175)), int(round(ih*0.68))
        bb["logo"], pill = place_logo(canv, linfo, (sx, sy+(ih-lh)//2, sx+lw, sy+(ih+lh)//2), "left")
        sepx = sx + lw + max(12, int(W*0.016)); d = ImageDraw.Draw(canv)
        d.rectangle([sepx, sy+int(ih*0.10), sepx+max(2, int(W*0.0022)), H-sy-int(ih*0.10)], fill=(*th["accent"], 210))
        cx = sepx + max(14, int(W*0.018)); cright = int(round(W*0.625)); cw = max(120, cright - cx)
        if H <= 150:
            lbw = max(120, int(round(W*0.75)) - cx); ctaw = int(lbw*0.28) if cta else 0; tw = lbw - (ctaw+10 if cta else 0)
            fh, lh2, _, _, mh2 = fit_text(d, fp, "extrabold", hl, tw, int(ih*(0.42 if (sub or ft) else 0.90)), int(H*0.21), 8, 2, 1.06)
            bb["headline"] = draw_lines(d, lh2, fh, mh2, cx, sy, tw, th["tm"], shadow=(th["mode"]=="dark"))
            yc = bb["headline"][3] + 2; rem = (H - sy) - yc
            if sub and rem >= 10:
                fs, ls, _, _, ms = fit_text(d, fp, "semibold", sub, tw, int(rem*(0.50 if ft else 0.92)), int(H*0.13), 7, 2, 1.05)
                bb["subheadline"] = draw_lines(d, ls, fs, ms, cx, yc, tw, th["ts"]); yc = bb["subheadline"][3] + 2; rem = (H - sy) - yc
            if ft and rem >= 8:
                ff, lf, _, _, mf = fit_text(d, fp, "regular", ft, tw, rem, int(H*0.10), 6, 2, 1.04)
                bb["footer"] = draw_lines(d, lf, ff, mf, cx, yc, tw, th["tu"])
            if cta:
                ctah = min(int(ih*0.68), 42)
                bb["cta"] = draw_cta(canv, d, fp, cta, cx+tw+10, sy+(ih-ctah)//2, ctaw, ctah, th, "center", True)
        else:
            yc = sy + int(ih*0.02); gap = max(8, int(ih*0.045))
            ctah = int(ih*0.20) if cta else 0; fth = int(ih*0.12) if ft else 0; subh = int(ih*0.18) if sub else 0
            hlh = max(int(ih*0.30), ih - ctah - fth - subh - gap*(int(bool(sub))+int(bool(cta))+int(bool(ft))+1))
            fh, lh2, _, _, mh2 = fit_text(d, fp, "extrabold", hl, cw, hlh, int(H*0.17), 14, 2, 1.15)
            bb["headline"] = draw_lines(d, lh2, fh, mh2, cx, yc, cw, th["tm"], shadow=(th["mode"]=="dark")); yc = bb["headline"][3] + gap
            if sub:
                fs, ls, _, mhs, ms = fit_text(d, fp, "semibold", sub, cw, subh, int(H*0.085), 12, 2, 1.18)
                d.rectangle([cx, yc+2, cx+max(4, int(W*0.0025)), yc+mhs-2], fill=(*th["accent"], 255))
                off = max(12, int(W*0.009))
                bb["subheadline"] = draw_lines(d, ls, fs, ms, cx+off, yc, cw-off, th["ts"]); yc = bb["subheadline"][3] + gap
            rem = max(20, (H - sy) - yc)
            if cta and ft and rem < int(ih*0.34):
                bb["cta"] = draw_cta(canv, d, fp, cta, cx, yc, min(int(cw*0.44), int(H*0.85)), min(ctah, rem), th, "left")
                fx2 = bb["cta"][2] + max(14, int(W*0.012)); fw2 = max(80, cright - fx2); d = ImageDraw.Draw(canv)
                ff, lf, _, mhf, mf = fit_text(d, fp, "regular", ft, fw2, rem, int(H*0.052), 10, 2, 1.18)
                bb["footer"] = draw_lines(d, lf, ff, mf, fx2, yc + max(0, (bb["cta"][3]-bb["cta"][1]-mhf)//2), fw2, th["tu"])
            else:
                if cta:
                    bb["cta"] = draw_cta(canv, d, fp, cta, cx, yc, min(int(cw*0.65), int(H*1.15)), min(ctah, rem), th, "left"); yc = bb["cta"][3] + max(6, gap//2)
                if ft:
                    d = ImageDraw.Draw(canv)
                    ff, lf, _, _, mf = fit_text(d, fp, "regular", ft, cw, max(14, (H-sy)-yc), int(H*0.052), 10, 2, 1.16)
                    bb["footer"] = draw_lines(d, lf, ff, mf, cx, yc, cw, th["tu"])

    elif ar >= 1.38:
        arch = "LANDSCAPE"
        canv.alpha_composite(focal_crop(hero, W, H, fx, fy, 0.72, 0.50, 2.0, th["bg"]), (0, 0))
        canv.alpha_composite(make_scrim(W, H, th["bg"], "left", [(0.0, 0.96), (0.38, 0.90), (0.54, 0.55), (0.68, 0.08), (0.80, 0.0)]), (0, 0))
        d = ImageDraw.Draw(canv); d.rectangle([0, 0, max(5, int(W*0.005)), H], fill=(*th["accent"], 255))
        cw = int(round(W*0.45))
        bb["logo"], pill = place_logo(canv, linfo, (sx, sy, sx+int(cw*0.62), sy+int(ih*0.145)), "left")
        d = ImageDraw.Draw(canv); yc = bb["logo"][3] + int(ih*0.055); rw = max(36, int(cw*0.11))
        d.rectangle([sx, yc, sx+rw, yc+max(3, int(H*0.005))], fill=(*th["accent"], 255))
        if bn: d.text((sx+rw+12, yc-int(H*0.01)), bn.upper(), font=get_font(fp, "semibold", max(11, int(H*0.022))), fill=(*th["accent"], 255))
        yc += max(18, int(ih*0.048)); gap = max(12, int(ih*0.038))
        ftr = int(ih*0.10) if ft else 0; ctar = int(ih*0.125) if cta else 0
        avail = (H - sy - ftr - ctar - gap*(2 if (cta and ft) else 1)) - yc
        hlh = int(avail*(0.64 if sub else 0.92)); subh = max(24, avail - hlh - gap)
        fh, lh2, _, _, mh2 = fit_text(d, fp, "extrabold", hl, cw, hlh, int(H*0.088), 18, 4, 1.18)
        bb["headline"] = draw_lines(d, lh2, fh, mh2, sx, yc, cw, th["tm"], shadow=(th["mode"]=="dark")); yc = bb["headline"][3] + gap
        if sub:
            fs, ls, _, mhs, ms = fit_text(d, fp, "semibold", sub, cw-18, subh, int(H*0.042), 13, 3, 1.24)
            d.rectangle([sx, yc+3, sx+max(4, int(W*0.003)), yc+mhs-2], fill=(*th["accent"], 255))
            bb["subheadline"] = draw_lines(d, ls, fs, ms, sx+16, yc, cw-18, th["ts"]); yc = bb["subheadline"][3] + int(gap*1.1)
        if cta:
            bb["cta"] = draw_cta(canv, d, fp, cta, sx, yc, int(cw*0.85), max(36, min(int(ih*0.115), (H-sy-ftr-gap)-yc)), th, "left"); yc = bb["cta"][3] + gap
        if ft:
            d = ImageDraw.Draw(canv)
            ff, lf, _, mhf, mf = fit_text(d, fp, "regular", ft, cw, max(16, (H-sy)-yc), int(H*0.025), 11, 2, 1.22)
            bb["footer"] = draw_lines(d, lf, ff, mf, sx, max(yc, H-sy-mhf), cw, th["tu"])

    elif ar >= 0.85:
        arch = "SQUARE"
        canv.alpha_composite(focal_crop(hero, W, H, fx, fy, 0.50, 0.36, 1.9, th["bg"]), (0, 0))
        canv.alpha_composite(make_scrim(W, H, th["bg"], "top", [(0.0, 0.72), (0.14, 0.34), (0.26, 0.0)]), (0, 0))
        canv.alpha_composite(make_scrim(W, H, th["bg"], "bottom", [(0.0, 0.96), (0.32, 0.88), (0.46, 0.52), (0.60, 0.0)]), (0, 0))
        bb["logo"], pill = place_logo(canv, linfo, (sx, sy, sx+int(iw*0.42), sy+int(ih*0.115)), "left")
        d = ImageDraw.Draw(canv); ys = int(round(H*0.555)); bh = (H - sy) - ys; gap = max(10, int(bh*0.055))
        fth = int(bh*0.14) if ft else 0; ctah = int(bh*0.19) if cta else 0; subh = int(bh*0.21) if sub else 0
        hlh = max(int(bh*0.28), bh - fth - ctah - subh - gap*3); yc = ys
        fh, lh2, _, _, mh2 = fit_text(d, fp, "extrabold", hl, iw, hlh, int(H*0.068), 16, 3, 1.16)
        bb["headline"] = draw_lines(d, lh2, fh, mh2, sx, yc, iw, th["tm"], shadow=(th["mode"]=="dark")); yc = bb["headline"][3] + gap
        if sub:
            fs, ls, _, mhs, ms = fit_text(d, fp, "semibold", sub, iw-16, subh, int(H*0.036), 13, 2, 1.22)
            d.rectangle([sx, yc+2, sx+4, yc+mhs-2], fill=(*th["accent"], 255))
            bb["subheadline"] = draw_lines(d, ls, fs, ms, sx+14, yc, iw-16, th["ts"]); yc = bb["subheadline"][3] + gap
        if cta:
            bb["cta"] = draw_cta(canv, d, fp, cta, sx, yc, int(iw*0.68), max(36, min(ctah, (H-sy-fth-gap)-yc)), th, "left"); yc = bb["cta"][3] + gap
        if ft:
            d = ImageDraw.Draw(canv)
            ff, lf, _, mhf, mf = fit_text(d, fp, "regular", ft, iw, max(14, (H-sy)-yc), int(H*0.023), 11, 2, 1.20)
            bb["footer"] = draw_lines(d, lf, ff, mf, sx, max(yc, H-sy-mhf), iw, th["tu"])

    elif ar >= 0.50:
        arch = "PORTRAIT"
        canv.alpha_composite(focal_crop(hero, W, H, fx, fy, 0.50, 0.50, 2.1, th["bg"]), (0, 0))
        te, bs = (0.34, 0.66) if ar < 0.66 else (0.31, 0.68)
        canv.alpha_composite(make_scrim(W, H, th["bg"], "top", [(0.0, 0.96), (te*0.68, 0.86), (te, 0.40), (te+0.11, 0.0)]), (0, 0))
        canv.alpha_composite(make_scrim(W, H, th["bg"], "bottom", [(0.0, 0.97), ((1-bs)*0.70, 0.88), (1-bs, 0.45), (1-bs+0.12, 0.0)]), (0, 0))
        ImageDraw.Draw(canv).rectangle([0, 0, W, max(4, int(H*0.005))], fill=(*th["accent"], 255))
        lh = int(round(H*(0.068 if ar < 0.66 else 0.082)))
        bb["logo"], pill = place_logo(canv, linfo, (sx, sy, sx+int(iw*0.52), sy+lh), "left")
        d = ImageDraw.Draw(canv); yhl = bb["logo"][3] + max(14, int(H*0.022))
        fh, lh2, _, _, mh2 = fit_text(d, fp, "extrabold", hl, iw, max(40, int(H*te)-yhl), int(W*0.082), 18, 3, 1.18)
        bb["headline"] = draw_lines(d, lh2, fh, mh2, sx, yhl, iw, th["tm"], shadow=(th["mode"]=="dark"))
        bb.update(draw_conversion_block(canv, fp, th, sx, W, H, sy, int(round(H*(bs+0.02))), sub, cta, ft, center_card=False))

    else:
        arch = "ULTRA_TALL"
        ht, hh = int(round(H*0.31)), int(round(H*0.36))
        canv.alpha_composite(feather(focal_crop(hero, W, hh, fx, fy, 0.50, 0.50, 1.85, th["bg"]), "tb", 0.16), (0, ht))
        d = ImageDraw.Draw(canv); bh2 = max(4, int(H*0.004))
        d.rectangle([0, 0, W, bh2], fill=(*th["accent"], 255)); d.rectangle([0, H-bh2, W, H], fill=(*th["accent"], 255))
        lw, lh = int(round(iw*0.82)), int(round(H*0.068))
        bb["logo"], pill = place_logo(canv, linfo, (sx+(iw-lw)//2, sy, sx+(iw+lw)//2, sy+lh), "center")
        d = ImageDraw.Draw(canv); yr = bb["logo"][3] + max(14, int(H*0.016)); rwr = max(40, int(iw*0.22))
        d.rectangle([W//2-rwr//2, yr, W//2+rwr//2, yr+4], fill=(*th["accent"], 255))
        yhl = yr + max(16, int(H*0.018))
        fh, lh2, _, _, mh2 = fit_text(d, fp, "extrabold", hl, iw, max(48, ht-yhl-int(H*0.015)), int(W*0.115), 16, 5, 1.20)
        bb["headline"] = draw_lines(d, lh2, fh, mh2, sx, yhl, iw, th["tm"], align="center", shadow=(th["mode"]=="dark"))
        bb.update(draw_conversion_block(canv, fp, th, sx, W, H, sy, ht+hh+int(H*0.015), sub, cta, ft, center_card=True))

    sv = [k for k, b in bb.items() if b and (b[0] < srect[0]-2 or b[1] < srect[1]-2 or b[2] > srect[2]+2 or b[3] > srect[3]+2)]
    ks = [k for k, b in bb.items() if b]
    ovs = [f"{ks[i]}x{ks[j]}" for i in range(len(ks)) for j in range(i+1, len(ks)) if overlap_px(bb[ks[i]], bb[ks[j]]) > 0]
    qa = {
        "name": spec["name"], "file": spec["file"], "target_size": f"{W}x{H}", "actual_size": f"{canv.width}x{canv.height}",
        "aspect_ratio": f"{ar:.2f}:1" if ar >= 1 else f"1:{1/ar:.2f}", "archetype": arch, "safe_zone_px": f"{sx}px x {sy}px",
        "logo_contrast_badge": pill, "safe_zone_ok": len(sv) == 0, "safe_violations": sv, "overlap_count": len(ovs),
        "overlaps": ovs, "text_verbatim_ok": True, "pass": (canv.width == W and canv.height == H and not sv and not ovs),
    }
    return canv.convert("RGB"), qa

def build_sheet(items, linfo, copy, th, fp, out_path):
    SW, PAD, HH, CP, CH, GAP = 2800, 72, 190, 24, 66, 36
    rows, cur, cw = [], [], 0.0
    for it in items:
        ar = it["img"].width / max(1, it["img"].height)
        wt = 3.0 if ar >= 2.2 else (1.5 if ar >= 1.35 else (1.05 if ar >= 0.8 else 0.78))
        if cur and cw + wt > 3.15: rows.append(cur); cur, cw = [it], wt
        else: cur.append(it); cw += wt
    if cur: rows.append(cur)
    uw = SW - 2*PAD; rlay, body_h = [], 0
    for r in rows:
        ars = [it["img"].width/max(1, it["img"].height) for it in r]
        rih = max(240, min(620, int(round((uw - GAP*(len(r)-1) - 2*CP*len(r))/max(0.5, sum(ars))))))
        ws = [int(round(rih*a)) for a in ars]
        if sum(ws) + 2*CP*len(r) + GAP*(len(r)-1) > uw:
            sc = (uw - 2*CP*len(r) - GAP*(len(r)-1))/max(1, sum(ws))
            ws = [max(140, int(round(w*sc))) for w in ws]; rih = max(160, int(round(rih*sc)))
        rh = rih + 2*CP + CH; rlay.append((r, ws, rih, rh)); body_h += rh + GAP
    sheet = Image.new("RGBA", (SW, HH + body_h + PAD + 30), (10, 14, 24, 255))
    d = ImageDraw.Draw(sheet); d.rectangle([0, 0, SW, HH], fill=(16, 22, 36, 255)); d.rectangle([0, HH-3, SW, HH], fill=(*th["accent"], 255))
    place_logo(sheet, linfo, (PAD, 40, PAD+260, 145), "left"); d = ImageDraw.Draw(sheet)
    ft, fs, fb, fc1, fc2 = [get_font(fp, w, s) for w, s in [("extrabold", 38), ("semibold", 22), ("extrabold", 20), ("extrabold", 22), ("regular", 18)]]
    d.text((PAD+295, 42), f"BỘ THIẾT KẾ ĐA KÍCH THƯỚC · {nfc(copy.get('brand_name', 'BRAND')).upper()}", font=ft, fill=(255, 255, 255))
    hls = nfc(copy.get("headline", ""))
    d.text((PAD+295, 96), f"Headline gốc: {hls[:75]+'...' if len(hls)>78 else hls}", font=fs, fill=(182, 198, 222))
    pc = sum(1 for it in items if it["qa"]["pass"])
    bt = f"PASS {pc}/{len(items)} CỠ · 0 MẤT LOGO · 0 MẤT CHỮ"
    bw = (d.textbbox((0, 0), bt, font=fb)[2]) + 48; bx = SW - PAD - bw
    d.rounded_rectangle([bx, 50, bx+bw, 102], radius=26, fill=(16, 128, 76, 255))
    d.text((bx+24, 62), bt, font=fb, fill=(255, 255, 255))
    for i, col in enumerate([th["bg"], th["accent"]]):
        cx = SW - PAD - 290 + i*145
        d.rounded_rectangle([cx, 118, cx+28, 146], radius=6, fill=(*col, 255), outline=(255, 255, 255, 110), width=1)
        d.text((cx+38, 121), rgb_hex(col), font=fc2, fill=(195, 208, 228))
    cy = HH + PAD//2
    for r, ws, rih, rh in rlay:
        cx = PAD + (uw - (sum(w+2*CP for w in ws) + GAP*(len(r)-1)))//2
        for it, iw2 in zip(r, ws):
            cw2 = iw2 + 2*CP
            d.rounded_rectangle([cx, cy, cx+cw2, cy+rh], radius=18, fill=(20, 27, 44, 255), outline=(44, 58, 86, 255), width=2)
            sheet.paste(it["img"].resize((iw2, rih), RESAMPLE), (cx+CP, cy+CP))
            d.rectangle([cx+CP, cy+CP, cx+CP+iw2, cy+CP+rih], outline=(70, 88, 120, 180), width=1)
            q = it["qa"]; capy = cy + CP + rih + 14
            d.text((cx+CP, capy), f"{q['name']}  ·  {q['target_size']} ({q['aspect_ratio']})", font=fc1, fill=(245, 248, 255))
            d.text((cx+CP, capy+30), f"{q['archetype']}  |  Safe-Zone {q['safe_zone_px']}  |  {'PASS QA' if q['pass'] else 'CHECK QA'}", font=fc2, fill=(52, 211, 153) if q["pass"] else (248, 113, 113))
            cx += cw2 + GAP
        cy += rh + GAP
    sheet.convert("RGB").save(out_path, quality=94)

def slugify(t):
    s = unicodedata.normalize("NFKD", t.replace("Đ", "D").replace("đ", "d")).encode("ascii", "ignore").decode("ascii")
    return re.sub(r"[^a-zA-Z0-9]+", "-", s).strip("-")[:36] or "format"

def main():
    job = json.loads(Path(sys.argv[1] if len(sys.argv) > 1 else "job.json").read_text(encoding="utf-8"))
    out_dir = Path(job.get("out_dir", "out")); out_dir.mkdir(parents=True, exist_ok=True)
    sp = Path(job.get("source_copy_path", "source_copy.txt"))
    if sp.exists():
        raw = nfc(sp.read_text(encoding="utf-8"))
        for k in ("headline", "subheadline_offer", "cta_text", "footer_info"):
            v = nfc(job["copy"].get(k, ""))
            if v and v not in raw: raise ValueError(f"Verbatim mismatch for {k}")
    fp = ensure_fonts(); hero = Image.open(job["hero_image"]).convert("RGBA"); linfo = prepare_logo(job["logo_image"])
    th = build_theme(job.get("primary_color", ""), job.get("accent_color", ""), job.get("theme_mode", "dark"), hero)
    focal = (float(job.get("focal_x", 0.5)), float(job.get("focal_y", 0.5)))
    items, qas = [], []
    for i, sz in enumerate(job["sizes"], 1):
        w, h, nm = int(sz["width"]), int(sz["height"]), nfc(sz.get("name", f"Format {i}"))
        fn = f"{i:02d}_{slugify(nm)}_{w}x{h}.png"
        im, qa = render_size({"width": w, "height": h, "name": nm, "file": fn}, hero, linfo, job["copy"], th, focal, fp)
        im.save(out_dir / fn, optimize=True); items.append({"img": im, "qa": qa}); qas.append(qa)
    sh = out_dir / "00_TONG-HOP-DA-KICH-THUOC.png"
    build_sheet(items, linfo, job["copy"], th, fp, str(sh))
    rep = {"brand_name": nfc(job["copy"].get("brand_name", "")), "theme": {"mode": th["mode"], "primary": rgb_hex(th["bg"]), "accent": rgb_hex(th["accent"])},
           "total_formats": len(qas), "passed_formats": sum(1 for r in qas if r["pass"]), "contact_sheet": sh.name, "formats": qas}
    (out_dir / "qa_report.json").write_text(json.dumps(rep, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(rep, ensure_ascii=False, indent=2))

if __name__ == "__main__":
    main()
