"""Pinta los banners de la tienda: paisajes por capas con luz, niebla y grano.

Uso: python scripts/banners.py [nombre ...]      (necesita numpy, scipy y pillow)
Deja un .webp por escena en src/assets/banners. El texto va a la izquierda,
asi que lo importante de cada escena queda a la derecha y cerca del centro vertical.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter, zoom

W, H, S = 1600, 800, 2
OUT = Path(__file__).resolve().parent.parent / 'src' / 'assets' / 'banners'
Y, X = np.mgrid[0:H, 0:W].astype(np.float32)


def rgb(h):
    h = h.lstrip('#')
    return np.array([int(h[i:i + 2], 16) for i in (0, 2, 4)], np.float32) / 255


def ramp(t, stops):
    """Degradado suave: t en 0..1, stops = [(pos, color)]"""
    p = [s[0] for s in stops]
    c = np.array([rgb(s[1]) for s in stops])
    return np.stack([np.interp(t, p, c[:, i]) for i in range(3)], -1).astype(np.float32)


def sky(stops):
    return ramp(Y / H, stops)


def fbm(rng, cells, octaves=5, sx=1.0, sy=1.0, size=(H, W), fall=0.5):
    out = np.zeros(size, np.float32)
    amp, total = 1.0, 0.0
    for o in range(octaves):
        n = cells * 2 ** o
        gh, gw = max(2, int(n * sy)) + 3, max(2, int(n * sx * size[1] / size[0])) + 3
        g = rng.random((gh, gw)).astype(np.float32)
        z = zoom(g, (size[0] / (gh - 3), size[1] / (gw - 3)), order=3)[:size[0], :size[1]]
        out += amp * z
        total += amp
        amp *= fall
    return out / total


def mix(img, color, a):
    a = np.clip(a, 0, 1)[..., None]
    return img * (1 - a) + (color if getattr(color, 'ndim', 1) == 3 else np.asarray(color)) * a


def screen(img, color, a):
    return 1 - (1 - img) * (1 - np.clip(np.asarray(color) * np.clip(a, 0, 1)[..., None], 0, 1))


def add(img, color, a):
    return img + np.asarray(color) * a[..., None]


def blob(cx, cy, r, p=2.0, ry=None):
    d = np.sqrt(((X - cx) / r) ** 2 + ((Y - cy) / (ry or r)) ** 2)
    return np.exp(-d ** p)


def disc(cx, cy, r, soft=1.2):
    return np.clip((r - np.hypot(X - cx, Y - cy)) / soft + 0.5, 0, 1)


def mask(draw):
    im = Image.new('L', (W * S, H * S), 0)
    draw(ImageDraw.Draw(im))
    return np.asarray(im.resize((W, H), Image.LANCZOS), np.float32) / 255


def line1d(rng, base, amp, cells, octaves=6, fall=0.5, sharp=0.0):
    x = np.zeros(W, np.float32)
    a = 1.0
    for o in range(octaves):
        n = cells * 2 ** o
        g = rng.random(n + 4)
        v = np.interp(np.linspace(0, n, W), np.arange(n + 4), g) if sharp else zoom(g, W / (n + 1), order=3)[:W]
        x += a * (v[:W] - 0.5)
        a *= fall
    return base - amp * x


def below(h, soft=1.2):
    return np.clip((Y - h[None, :]) / soft + 0.5, 0, 1)


def pine(d, x, y, h, rng, lean=0.0):
    """Pino de silueta irregular, dibujado al doble de tamano"""
    x, y, h = x * S, y * S, h * S
    n = max(5, int(h / 13))
    w = h * rng.uniform(0.17, 0.23)
    left, right = [], []
    for i in range(n):
        t0, t1 = i / n, (i + 1) / n
        half = w * (t1 ** 0.85) * rng.uniform(0.85, 1.12)
        left += [(x - w * 0.55 * t0 ** 0.9, y - h * (1 - t0)), (x - half, y - h * (1 - t1) + h * 0.012)]
        half = w * (t1 ** 0.85) * rng.uniform(0.85, 1.12)
        right += [(x + w * 0.55 * t0 ** 0.9, y - h * (1 - t0)), (x + half, y - h * (1 - t1) + h * 0.012)]
    d.polygon([(x, y - h * 1.04)] + left + [(x - h * 0.012, y), (x + h * 0.012, y)] + right[::-1], fill=255)
    d.rectangle([x - h * 0.014, y - h * 0.05, x + h * 0.014, y + h * 0.1], fill=255)


def forest_mask(rng, ridge, lo, hi, step):
    def go(d):
        x = -20.0
        while x < W + 20:
            i = int(np.clip(x, 0, W - 1))
            pine(d, x, ridge[i] + 10, rng.uniform(lo, hi) * (0.75 + 0.5 * rng.random()), rng)
            x += step * rng.uniform(0.45, 1.4)
    return np.maximum(mask(go), below(ridge))


def layer(img, m, top, bottom, ridge, depth=260, haze=None, hz=0.0):
    """Capa de terreno: color arriba y abajo, con niebla que sube desde el fondo"""
    t = np.clip((Y - ridge.min()) / depth, 0, 1)
    col = ramp(t, [(0, top), (1, bottom)])
    if haze is not None:
        col = mix(col, rgb(haze), np.clip(t, 0, 1) ** 1.6 * hz)
    a = m[..., None]
    return img * (1 - a) + col * a


def stars(img, rng, n, ymax=H, tint=True, big=10):
    f = np.zeros((H, W, 3), np.float32)
    for _ in range(n):
        x, y = rng.integers(2, W - 2), int(rng.random() ** 1.3 * (ymax - 3)) + 1
        c = rgb(rng.choice(['#ffffff', '#cfe0ff', '#ffe9cf', '#ffd6ee'])) if tint else 1.0
        f[y, x] = np.maximum(f[y, x], c * rng.uniform(0.25, 1.0))
    img = img + f * 0.9 + gaussian_filter(f, (0.8, 0.8, 0)) * 1.4
    for _ in range(big):
        x, y = rng.uniform(0, W), rng.uniform(0, ymax * 0.85)
        s = rng.uniform(5, 11)
        g = blob(x, y, s * 0.36) + 0.55 * blob(x, y, s * 2.2, 1, ry=0.9) + 0.55 * blob(x, y, 0.9, 1, ry=s * 2.2)
        img = add(img, rgb('#eef4ff'), g * rng.uniform(0.6, 1.0))
    return img


def rays(cx, cy, rng, n=26, p=1.0):
    a = np.arctan2(Y - cy, X - cx)
    v = np.zeros_like(a)
    for k in range(n):
        v += rng.random() * np.cos(a * rng.integers(5, 46) + rng.uniform(0, 6.28))
    v = np.clip(v / np.abs(v).max(), 0, 1) ** p
    return v


def clouds(rng, base, cells=3, sx=0.6, sy=1.6, cut=0.5, gain=3.2):
    n = fbm(rng, cells, 6, sx, sy)
    n = (n - n.mean()) / n.std() * 0.16 + 0.5
    return np.clip((n - cut) * gain, 0, 1) * base


def mirror(img, y0, rng, tint, amt=0.35, ripple=5.0, squash=1.0):
    """Reflejo en el agua desde la linea y0"""
    rows = np.arange(y0, H)
    src = np.clip(y0 - (rows - y0) * squash, 0, H - 1).astype(int)
    d = (rows - y0) / max(1, H - y0)
    n = gaussian_filter(rng.random((len(rows), W)).astype(np.float32), (0.8, 38))
    n = (n - n.mean()) / n.std()
    xs = np.clip(X[y0:] + n * ripple * (0.4 + 2.4 * d[:, None]), 0, W - 1).astype(int)
    r = gaussian_filter(img[src[:, None], xs], (1.2, 2.2, 0))
    r = r * (1 - amt) + rgb(tint) * amt
    glint = np.clip(n - 1.5, 0, 1) * 0.16 * (1 - d[:, None] * 0.4)
    out = img.copy()
    out[y0:] = r + glint[..., None]
    out[y0:y0 + 3] = out[y0:y0 + 3] * 0.6 + 0.4 * out[y0:y0 + 3].max(-1, keepdims=True)
    return out


def bloom(img, t=0.75, s=26, k=0.5):
    b = np.clip(img - t, 0, None)
    return img + (gaussian_filter(b, (s, s, 0)) + gaussian_filter(b, (s * 3, s * 3, 0))) * k / (1 - t) * 0.5


def save(name, img, rng, grain=0.012, vignette=0.22):
    d = np.hypot((X - W / 2) / W, (Y - H / 2) / H)
    img = img * (1 - vignette * np.clip(d * 1.5, 0, 1) ** 2.2)[..., None]
    img = img + (gaussian_filter(rng.normal(0, 1, (H, W)).astype(np.float32), 0.5) * grain)[..., None]
    img = np.clip(img, 0, 1)
    OUT.mkdir(parents=True, exist_ok=True)
    Image.fromarray((img * 255 + 0.5).astype(np.uint8)).save(OUT / f'{name}.webp', quality=80, method=6)
    print(name, (OUT / f'{name}.webp').stat().st_size // 1024, 'KB')


def birds(d, pts):
    for x, y, s in pts:
        x, y, s = x * S, y * S, s * S
        d.line([(x - s, y - s * 0.28), (x - s * 0.45, y - s * 0.42), (x, y), (x + s * 0.45, y - s * 0.42), (x + s, y - s * 0.28)], fill=255, width=int(max(2, s * 0.13)), joint='curve')


# ---------- Escenas ----------
def forest(rng):
    img = sky([(0, '#0d5a66'), (0.3, '#3fa596'), (0.5, '#b9e3b0'), (0.62, '#fdf3c0'), (1, '#f3f0c8')])
    sx, sy = 1130, 330
    img = screen(img, rgb('#fff3b0'), blob(sx, sy, 420, 1.2) * 0.85)
    img = mix(img, rgb('#fffbe6'), disc(sx, sy, 62, 3))
    img = screen(img, rgb('#fff6c9'), clouds(rng, 0.32, 3, 0.4, 1.8) * np.clip(1 - Y / 420, 0, 1))
    specs = [(400, 90, 2, 22, 44, 11, '#8fcdb6', '#d8efc6', 0.9), (455, 100, 3, 36, 70, 15, '#57aa97', '#bfe2bb', 0.85), (520, 90, 3, 60, 108, 22, '#2b8377', '#94ccab', 0.8),
             (600, 80, 3, 96, 170, 32, '#145e5b', '#5aa88f', 0.65), (705, 70, 2, 150, 270, 52, '#083c40', '#1f6a60', 0.4)]
    for i, (b, a, c, lo, hi, st, top, hz, k) in enumerate(specs):
        r = line1d(rng, b, a, c)
        img = layer(img, forest_mask(rng, r, lo, hi, st), top, top, r - hi * 0.6, 240, hz, k)
        if i < 4:
            img = screen(img, rgb('#fff2b8'), rays(sx, sy, rng, 24, 1.6) * blob(sx, sy, 620, 1.6) * 0.30)
            fog = clouds(rng, 1, 2, 0.35, 2.4, 0.42, 2.4) * np.exp(-((Y - b - 70) / 60) ** 2)
            img = mix(img, rgb('#f4f7d6'), fog * (0.42 - i * 0.07))
    img = mix(img, rgb('#0a4347'), mask(lambda d: birds(d, [(890, 250, 17), (940, 225, 13), (972, 262, 10), (1290, 215, 12)])) * 0.75)
    save('forest', bloom(img, 0.82, 22, 0.35), rng)


def sunset(rng):
    img = sky([(0, '#2c1a5c'), (0.2, '#7a2f83'), (0.38, '#e0567c'), (0.52, '#ff9a62'), (0.6, '#ffd98a'), (1, '#ffe6a8')])
    sx, sy = 1120, 392
    c = clouds(rng, 1, 3, 0.35, 3.0, 0.47, 3.4)
    lit = np.clip(1 - np.abs(Y - 330) / 330, 0, 1)
    img = mix(img, ramp(np.clip(Y / 420, 0, 1), [(0, '#5a2a7c'), (0.5, '#ff6f7d'), (1, '#ffd08a')]), c * 0.72 * lit)
    img = screen(img, rgb('#ffc46b'), blob(sx, sy, 460, 1.15) * 0.8)
    img = mix(img, rgb('#fff4cf'), disc(sx, sy, 84, 3))
    for b, a, cc, top, bot, hz in [(430, 120, 3, '#c95a82', '#ffb27d', 0.85), (470, 120, 4, '#8f3f7d', '#f08a7c', 0.75), (515, 90, 5, '#57296b', '#b4587c', 0.6)]:
        r = line1d(rng, b, a, cc, 7, 0.52, 1)
        img = layer(img, below(r), top, top, r, 190, bot, hz)
        img = screen(img, rgb('#ffcf8a'), blob(sx, sy, 330, 1.6) * 0.28)
    img = mirror(img, 548, rng, '#4b1f5e', 0.24, 6, 1.12)
    img = screen(img, rgb('#ffd79a'), np.exp(-((X - sx) / 70) ** 2) * np.clip((Y - 548) / 30, 0, 1) * (0.35 + 0.65 * (gaussian_filter(rng.random((H, W)).astype(np.float32), (0.9, 16)) > 0.505)) * 0.5)
    r = line1d(rng, 775, 40, 2)
    r += -130 * np.exp(-((np.arange(W) - 110) / 230) ** 2) - 70 * np.exp(-((np.arange(W) - 1560) / 170) ** 2)
    img = layer(img, forest_mask(rng, r, 50, 130, 26), '#1c0d33', '#1c0d33', r)

    def boat(d):
        x, y = 900 * S, 612 * S
        d.polygon([(x - 62 * S, y - 9 * S), (x + 62 * S, y - 9 * S), (x + 44 * S, y + 9 * S), (x - 46 * S, y + 9 * S)], fill=255)
        d.ellipse([x - 8 * S, y - 46 * S, x + 8 * S, y - 30 * S], fill=255)
        d.polygon([(x - 11 * S, y - 9 * S), (x - 7 * S, y - 32 * S), (x + 8 * S, y - 32 * S), (x + 12 * S, y - 9 * S)], fill=255)
        d.line([(x + 6 * S, y - 27 * S), (x + 52 * S, y - 64 * S)], fill=255, width=3 * S)
    img = mix(img, rgb('#1c0d33'), mask(boat))
    save('sunset', bloom(img, 0.8, 24, 0.4), rng)


def ocean(rng):
    img = sky([(0, '#7fe6e4'), (0.16, '#2bb3cf'), (0.45, '#0f6ca6'), (0.75, '#0a3f7a'), (1, '#062653')])
    cx = 1080
    img = screen(img, rgb('#d8fff6'), blob(cx, -60, 560, 1.2, 330) * 0.9)
    sh = rays(cx, -260, rng, 30, 1.5) * np.clip(1 - Y / 640, 0, 1) ** 1.2
    img = screen(img, rgb('#c6fff4'), gaussian_filter(sh, 5) * 0.55)
    caus = np.abs(fbm(rng, 9, 4, 0.5, 2.0) - 0.5)
    img = screen(img, rgb('#eafffb'), np.clip(0.035 - caus, 0, 1) * 22 * np.clip(1 - Y / 130, 0, 1) * 0.7)

    def whale(d):
        x, y, k = 1120, 345, 1.0
        P = lambda a, b: ((x + a * k) * S, (y + b * k) * S)
        t = np.linspace(0, 1, 60)
        top = [P(-250 + 430 * u, -27 - 53 * np.sin(np.pi * u ** 1.35) ** 0.72 * (0.25 + 0.75 * min(1, u * 1.7))) for u in t]
        bot = [P(180 - 430 * u, -9 + 49 * np.sin(np.pi * (1 - u) ** 1.75) ** 0.62 * (0.18 + 0.82 * min(1, (1 - u) * 1.5))) for u in t]
        d.polygon(top + bot, fill=255)
        d.polygon([P(-215, -30), P(-290, -32), P(-352, -86), P(-322, -38), P(-372, 0), P(-300, -10), P(-215, -8)], fill=255)
        d.polygon([P(70, 22), P(20, 96), P(-28, 118), P(0, 60), P(20, 18)], fill=255)
        d.polygon([P(-110, -62), P(-146, -88), P(-140, -52)], fill=255)
    m = mask(whale)
    body = ramp(np.clip((Y - 265) / 150, 0, 1), [(0, '#2f8fb6'), (0.45, '#1a5e93'), (0.62, '#5aa9c9'), (1, '#7cc3da')])
    img = mix(img, body, m * 0.95)
    edge = np.clip(m - np.roll(m, 5, 0), 0, 1)
    img = screen(img, rgb('#c9fff5'), gaussian_filter(edge, 2) * 0.9)
    groove = mask(lambda d: [d.line([((1120 + a) * S, (368 + i * 7) * S), ((1120 + 165 - i * 9) * S, (352 + i * 8) * S)], fill=255, width=2 * S) for i, a in enumerate([20, 14, 10, 14, 26])])
    img = mix(img, rgb('#2d7ea8'), groove * m * 0.5)
    img = mix(img, rgb('#06264a'), mask(lambda d: d.ellipse([1247 * S, 336 * S, 1255 * S, 344 * S], fill=255)))

    def fish(d, pts):
        for x, y, s in pts:
            x, y, s = x * S, y * S, s * S
            d.ellipse([x - s, y - s * 0.36, x + s, y + s * 0.36], fill=255)
            d.polygon([(x - s * 0.8, y), (x - s * 1.6, y - s * 0.45), (x - s * 1.6, y + s * 0.45)], fill=255)
    pts = [(700 + 150 * np.cos(a) * r + rng.normal(0, 14), 470 + 62 * np.sin(a) * r + rng.normal(0, 9), rng.uniform(5, 9)) for a, r in zip(rng.uniform(0, 6.28, 64), rng.uniform(0.35, 1, 64))]
    img = mix(img, rgb('#0a3a68'), mask(lambda d: fish(d, pts)) * 0.85)
    for b, a, col, hz, k in [(600, 80, '#0e5a8e', '#1d7fae', 0.5), (665, 80, '#083f70', '#0f5f90', 0.4), (735, 60, '#04234a', '#04234a', 0)]:
        r = line1d(rng, b, a, 4, 6, 0.55)
        base = below(r)

        def reef(d, r=r, b=b):
            for _ in range(46):
                x = rng.uniform(0, W); y = r[int(min(W - 1, x))] + 14; n = rng.integers(3, 7); s = rng.uniform(26, 84) * (b / 735)
                if rng.random() < 0.5:
                    for j in range(n):
                        an = -1.57 + (j - n / 2) * 0.28 + rng.normal(0, 0.08)
                        px, py = x, y
                        for q in range(5):
                            nx, ny = px + np.cos(an) * s / 5, py + np.sin(an) * s / 5
                            d.line([(px * S, py * S), (nx * S, ny * S)], fill=255, width=int((6 - q) * S * 0.9 * s / 60) + 2)
                            an += rng.normal(0, 0.26); px, py = nx, ny
                        e = 3.2 * S * s / 60; d.ellipse([px * S - e, py * S - e, px * S + e, py * S + e], fill=255)
                else:
                    q = s * 0.42; d.ellipse([(x - q * 1.3) * S, (y - q * 0.9) * S, (x + q * 1.3) * S, (y + q) * S], fill=255)
        img = layer(img, np.maximum(base, mask(reef)), col, col, r, 200, hz, k)
    save('ocean', img, rng)


def space(rng):
    img = sky([(0, '#05061c'), (0.6, '#0d0b33'), (1, '#1a0f45')])
    n1, n2 = fbm(rng, 2, 7, 0.8, 1.0, fall=0.56), fbm(rng, 3, 7, 0.8, 1.0, fall=0.56)
    n1 = np.clip((n1 - 0.46) * 5, 0, 1); n2 = np.clip((n2 - 0.48) * 5, 0, 1)
    band = np.exp(-(((Y - 400) + (X - 800) * 0.32) / 260) ** 2)
    img = screen(img, rgb('#7a2bd6'), n1 * band * 0.75)
    img = screen(img, rgb('#ff4f9a'), (n1 * n2) ** 1.1 * band * 0.8)
    img = screen(img, rgb('#25a7ff'), n2 * np.exp(-(((Y - 300) + (X - 800) * 0.32) / 330) ** 2) * 0.42)
    img = screen(img, rgb('#ffd7a1'), (n1 * n2) ** 2.4 * band * 0.9)
    img *= (1 - 0.55 * np.clip((fbm(rng, 4, 6, 0.8, 1.2) - 0.54) * 6, 0, 1) * band)[..., None]
    img = stars(img, rng, 1500, H, True, 16)
    cx, cy, R = 1150, 400, 168
    dx, dy = (X - cx) / R, (Y - cy) / R
    rr = np.hypot(dx, dy)
    z = np.sqrt(np.clip(1 - rr ** 2, 0, 1))
    tilt = 0.32
    u = dx * np.sin(tilt) + dy * np.cos(tilt)
    wob = (fbm(rng, 5, 5, 0.4, 1.6) - 0.5) * 0.26
    bands = ramp(np.clip((u + wob + 1) / 2, 0, 1), [(0, '#ffcf9e'), (0.2, '#f08a5d'), (0.32, '#ffd9a8'), (0.45, '#d9607a'), (0.55, '#ffc08a'), (0.68, '#b8447f'), (0.8, '#f59a72'), (1, '#8a2f7a')])
    light = np.clip(dx * -0.62 + dy * -0.46 + z * 0.64, 0, 1)
    ball = bands * (0.07 + 1.02 * light ** 0.85)[..., None] + rgb('#ff9ad1') * (np.clip(1 - z, 0, 1) ** 3 * light * 0.6)[..., None]
    a = -tilt
    qx, qy = (X - cx) * np.cos(a) - (Y - cy) * np.sin(a), (X - cx) * np.sin(a) + (Y - cy) * np.cos(a)
    rad = np.hypot(qx, qy / 0.24) / R
    grain = np.interp(rad, np.linspace(1.3, 2.35, 90), gaussian_filter(rng.random(90), 0.9) * 0.9 + 0.28)
    ring = np.clip((rad - 1.36) * 30, 0, 1) * np.clip((2.28 - rad) * 14, 0, 1) * grain * (1 - 0.85 * np.exp(-((rad - 1.83) / 0.022) ** 2))
    shadow = 1 - 0.85 * ((qx > 0) & (qy < 0) & (np.abs(qy / 0.24) < R * 0.95) & (qx < R * 2.0)).astype(np.float32) * 0.55
    rc = ramp(np.clip((rad - 1.3) / 1.05, 0, 1), [(0, '#ffe3bd'), (0.5, '#f7b58f'), (1, '#c78bd0')])
    img = screen(img, rgb('#ff8f7a'), blob(cx - 40, cy - 30, 330, 1.5) * 0.30)
    img = mix(img, rc, gaussian_filter(ring * shadow * (qy < 0), 0.7) * 0.92)
    img = mix(img, ball, disc(cx, cy, R, 1.6))
    front = gaussian_filter(ring * (qy >= 0), 0.7)
    img = mix(img, rc * 1.04, front * 0.95)
    for mx, my, mr, c in [(820, 250, 27, '#a9c8ff'), (1440, 585, 19, '#ffd3a8')]:
        l = np.clip(((X - mx) * -0.62 + (Y - my) * -0.46) / mr + 0.64, 0, 1)
        img = mix(img, rgb(c) * (0.08 + l)[..., None] * (0.82 + 0.3 * fbm(rng, 26, 2))[..., None], disc(mx, my, mr))
    save('space', bloom(img, 0.85, 14, 0.25), rng)


def dojo(rng):
    img = sky([(0, '#7fa6dc'), (0.25, '#c3a9dd'), (0.42, '#ffb8c6'), (0.55, '#ffd9bf'), (1, '#ffe8cf')])
    c = clouds(rng, 1, 3, 0.35, 3.2, 0.5, 3)
    img = mix(img, rgb('#fff1ee'), c * np.clip(1 - np.abs(Y - 220) / 260, 0, 1) * 0.7)
    img = screen(img, rgb('#fff0c4'), blob(760, 330, 300, 1.4) * 0.5)
    img = mix(img, rgb('#fff9ea'), disc(760, 318, 44, 2.5) * 0.95)
    x = np.arange(W)
    f = 520 - 330 * np.clip(1 - np.abs((x - 1180) / 560.0), 0, 1) ** 1.45
    f = np.where(np.abs(x - 1180) < 42, np.maximum(f, 232 + 4 * np.sin(x / 7.0)), f) + line1d(rng, 0, 12, 14)
    m = below(f)
    img = layer(img, m, '#7c86c2', '#7c86c2', f, 290, '#f3c3d0', 0.95)
    snow = 300 + 46 * np.abs(((x / 46.0 + 0.3 * np.sin(x / 31.0)) % 2) - 1) + line1d(rng, 0, 30, 24)
    sm = m * np.clip((snow[None, :] - Y) / 3 + 0.5, 0, 1)
    side = np.clip((X - 1180) / 260 + 0.45, 0, 1)
    img = mix(img, rgb('#ffffff') * (1 - side)[..., None] + rgb('#cdd2f2') * side[..., None], sm)
    for b, a, top, hz in [(492, 60, '#8c86b8', '#f4c4cf'), (520, 44, '#5f679c', '#d9a9c4')]:
        r = line1d(rng, b, a, 4)
        img = layer(img, forest_mask(rng, r, 10, 24, 9), top, top, r, 90, hz, 0.75)
    img = mirror(img, 545, rng, '#8fa3d6', 0.26, 5, 1.05)

    def torii(d, y0=0, flip=1):
        P = lambda a, b: (a * S, (y0 + flip * b) * S)
        for px in (862, 1018):
            s = 1 if px < 940 else -1
            d.polygon([P(px - 10, -190), P(px + 10, -190), P(px + 13 - s * 7, 0), P(px - 13 - s * 7, 0)], fill=255)
        d.polygon([P(842, -158), P(1038, -158), P(1038, -142), P(842, -142)], fill=255)
        d.rectangle([932 * S, min(P(0, -186)[1], P(0, -158)[1]), 948 * S, max(P(0, -186)[1], P(0, -158)[1])], fill=255)
        t = np.linspace(-1, 1, 30)
        d.polygon([P(940 + 128 * u, -186 - 16 * u * u) for u in t] + [P(940 + 134 * u, -208 - 20 * u * u) for u in t[::-1]], fill=255)

    def roof(d, y0=0, flip=1):
        P = lambda a, b: (a * S, (y0 + flip * b) * S)
        t = np.linspace(-1, 1, 30)
        d.polygon([P(940 + 134 * u, -206 - 20 * u * u) for u in t] + [P(940 + 142 * u, -218 - 23 * u * u) for u in t[::-1]], fill=255)
    for flip, k in ((-1, 0.5), (1, 1.0)):
        img = mix(img, ramp(np.clip((X - 840) / 200, 0, 1), [(0, '#f2503c'), (1, '#b3252f')]), gaussian_filter(mask(lambda d: torii(d, 602, flip)), 0 if flip > 0 else 2.0) * k)
        img = mix(img, rgb('#33223d'), gaussian_filter(mask(lambda d: roof(d, 602, flip)), 0 if flip > 0 else 2.0) * k)

    def branch(d, x, y, an, ln, w, tips):
        if ln < 24:
            tips.append((x, y)); return
        for _ in range(4):
            nx, ny = x + np.cos(an) * ln / 4, y + np.sin(an) * ln / 4
            d.line([(x * S, y * S), (nx * S, ny * S)], fill=255, width=max(2, int(w * S)))
            x, y = nx, ny; an += rng.normal(0, 0.1); tips.append((x, y))
        for da in (-0.5, 0.34):
            branch(d, x, y, an + da + rng.normal(0, 0.12), ln * rng.uniform(0.66, 0.8), w * 0.64, tips)
    tips = []
    bm = mask(lambda d: (branch(d, 1660, 120, 3.22, 135, 15, tips), branch(d, 1640, 210, 3.2, 80, 9, tips), branch(d, 1650, 20, 3.05, 120, 10, tips)))
    img = mix(img, rgb('#4a2b35'), bm)
    for col, n, lo, hi, dy in [('#e0709d', 2, 8, 15, 5), ('#ff9fc0', 2, 8, 14, 0), ('#ffc6d8', 1, 6, 11, -4), ('#fff0f4', 1, 3, 5, -5)]:
        def puff(d):
            for tx, ty in tips:
                for _ in range(n):
                    r = rng.uniform(lo, hi); px, py = tx + rng.normal(0, 11), ty + rng.normal(0, 9) + dy
                    for j in range(5):
                        a = j * 1.2566 + r; e = r * 0.42
                        d.ellipse([(px + np.cos(a) * r * 0.45 - e) * S, (py + np.sin(a) * r * 0.45 - e) * S, (px + np.cos(a) * r * 0.45 + e) * S, (py + np.sin(a) * r * 0.45 + e) * S], fill=255)
        img = mix(img, rgb(col), mask(puff) * 0.94)
    save('dojo', bloom(img, 0.86, 22, 0.25), rng)


def synth(rng):
    hz, cx = 430, 1060
    img = sky([(0, '#0b0526'), (0.28, '#2c0f5e'), (0.46, '#8a1f8f'), (0.537, '#ff5da2'), (0.54, '#140633'), (1, '#0a0322')])
    img = np.where((Y < hz)[..., None], stars(img, rng, 420, 320, True, 7), img)
    img = screen(img, rgb('#ff4fa0'), blob(cx, 300, 400, 1.3) * 0.5 * (Y < hz))
    sun = disc(cx, 290, 168, 1.6) * (Y < hz)
    cut = np.ones_like(Y)
    for i in range(8):
        y0 = 292 + i * 18.5
        cut *= 1 - ((Y > y0) & (Y < y0 + 2.2 + i * 1.35))
    img = mix(img, ramp(np.clip((Y - 122) / 320, 0, 1), [(0, '#fff07a'), (0.4, '#ffb04f'), (0.7, '#ff5fa0'), (1, '#d92bc4')]), sun * cut)
    x = np.arange(W)
    for b, a, top, e, sd in [(430, 150, '#3a1170', '#c43cff', 1), (440, 120, '#1b0745', '#2be6ff', 2)]:
        r = line1d(rng, b, a, 6, 5, 0.5, 1)
        r = np.minimum(r, hz) + 150 * np.exp(-((x - cx) / 230) ** 2)
        r = np.minimum(r, hz)
        m = below(r) * (Y < hz)
        img = layer(img, m, top, '#0f0433', r, 150)
        ed = np.exp(-((Y - r[None, :]) / 1.6) ** 2) * (Y < hz)
        img = add(img, rgb(e), ed * 0.9 + gaussian_filter(ed, 7) * 0.9)
    d = np.clip((Y - hz) / (H - hz), 1e-3, 1)
    gz = 1 / d
    fx = np.abs(((X - cx) / (W * 0.052) / d * 0.62) % 1 - 0.5)
    wx = 0.5 - fx
    lx = np.exp(-(wx / (0.012 / d.clip(0.05) * 0.55)) ** 2)
    fz = np.abs((gz * 2.4) % 1 - 0.5)
    lz = np.exp(-((0.5 - fz) / (0.016 * gz).clip(0.016, 0.28)) ** 2)
    g = np.maximum(lx, lz) * np.clip(d * 5, 0.12, 1) * (Y >= hz)
    img = add(img, rgb('#27d9ff') * 0.55 + rgb('#ff4fd8') * 0.35, g * 0.85 + gaussian_filter(g, 5) * 0.6)
    img = screen(img, rgb('#ff6fb4'), blob(cx, hz, 330, 1.2, 90) * (Y >= hz) * 0.75)
    img = add(img, rgb('#ff9fd8'), np.exp(-((Y - hz) / 2.0) ** 2) * 0.9 + np.exp(-((Y - hz) / 14) ** 2) * 0.28)

    def palm(dr, bx, by, h, k):
        px, py = bx, by
        for i in range(18):
            nx, ny = bx + k * 46 * (i / 17) ** 2, by - h * (i + 1) / 18
            dr.line([(px * S, py * S), (nx * S, ny * S)], fill=255, width=int((12 - i * 0.35) * S)); px, py = nx, ny
        for an in (-2.95, -2.45, -1.95, -1.35, -0.8, -0.3, 0.12, 3.3):
            q = [(px, py)]; a = an; L = h * 0.42
            for i in range(12):
                q.append((q[-1][0] + np.cos(a) * L / 12, q[-1][1] + np.sin(a) * L / 12)); a += 0.085 * (1 if np.cos(an) > 0 else -1)
            for i in range(1, 12):
                t = i / 12; w = L * 0.17 * np.sin(np.pi * min(1, t + 0.12)) + 2
                dr.line([(q[i][0] * S, q[i][1] * S), (q[i + 1][0] * S, q[i + 1][1] * S)], fill=255, width=4 * S)
                dr.polygon([(q[i][0] * S, q[i][1] * S), ((q[i + 1][0]) * S, (q[i + 1][1]) * S), ((q[i + 1][0] + np.cos(an) * w * 0.4) * S, (q[i + 1][1] + w) * S)], fill=255)
    pm = mask(lambda dr: (palm(dr, 1480, 640, 400, -1), palm(dr, 1400, 590, 270, -1), palm(dr, 560, 600, 300, 1)))
    img = mix(img, rgb('#0a0222'), pm)
    save('synth', bloom(img, 0.72, 16, 0.5), rng, vignette=0.3)


def aurora(rng):
    img = sky([(0, '#030b22'), (0.4, '#0a2344'), (0.62, '#174a63'), (1, '#1c5a6b')])
    img = stars(img, rng, 900, 460, True, 10)
    x = np.arange(W)
    for k, (base, col, col2, amp, g) in enumerate([(330, '#2dffa8', '#7d5bff', 90, 1.0), (262, '#4dffd0', '#e04bff', 110, 0.8), (392, '#8dff9a', '#22c7ff', 60, 0.7)]):
        foot = line1d(rng, base, amp * 0.9, 2, 4, 0.5) + 34 * np.sin(x / 150.0 + k * 2)
        streak = gaussian_filter(rng.random(W).astype(np.float32), 2.2) * 0.5 + gaussian_filter(rng.random(W).astype(np.float32), 22) * 2.2
        streak = np.clip((streak - streak.min()) / np.ptp(streak), 0, 1) ** 1.5
        up = foot[None, :] - Y
        prof = np.where(up > 0, np.exp(-up / 120), np.exp(up / 9))
        inten = prof * (0.2 + 0.95 * streak)[None, :] * g * np.clip(0.35 + X / W * 1.0, 0, 1)
        t = np.clip(up / 260, 0, 1)
        img = add(img, ramp(t, [(0, col), (0.45, col), (1, col2)]), inten * 0.5)
        img = add(img, rgb(col), gaussian_filter(inten, 30) * 0.16)
    r = line1d(rng, 440, 230, 4, 7, 0.52, 1)
    m = below(r)
    slope = np.gradient(gaussian_filter(r, 2))
    img = layer(img, m, '#1b4562', '#1b4562', r, 180, '#2c7f86', 0.7)
    patch = fbm(rng, 16, 4, 1.3, 0.8)
    patch = (patch - patch.mean()) / patch.std()
    sn = m * np.clip((r[None, :] + 46 + patch * 26 - Y) / 7, 0, 1)
    lit = np.clip(0.6 - gaussian_filter(slope, 5)[None, :] * 0.7 + patch * 0.1, 0.16, 0.9)
    img = mix(img, rgb('#b9efe6'), sn * lit)
    r2 = line1d(rng, 520, 50, 3)
    img = layer(img, forest_mask(rng, r2, 26, 60, 12), '#0a2b40', '#0a2b40', r2, 100, '#1f6470', 0.5)
    img = mirror(img, 548, rng, '#072036', 0.22, 5, 1.08)
    r3 = line1d(rng, 760, 50, 2) - 90 * np.exp(-((x - 90) / 220) ** 2) - 60 * np.exp(-((x - 1540) / 190) ** 2)
    img = layer(img, forest_mask(rng, r3, 80, 210, 40), '#020d1c', '#020d1c', r3)
    save('aurora', bloom(img, 0.8, 18, 0.3), rng)


def city(rng):
    img = sky([(0, '#0a1238'), (0.3, '#27307a'), (0.5, '#7a4b9e'), (0.66, '#f08a8f'), (1, '#ffc08f')])
    img = stars(img, rng, 260, 260, False, 4)
    mx, my = 1120, 250
    img = screen(img, rgb('#ffe3c0'), blob(mx, my, 330, 1.3) * 0.5)
    img = mix(img, ramp(np.clip(fbm(rng, 7, 4), 0, 1), [(0.3, '#e9c9b4'), (0.6, '#fff5e2')]), disc(mx, my, 96, 2))
    img = mix(img, rgb('#ffb3b0'), clouds(rng, 1, 3, 0.3, 4, 0.5, 3) * np.clip(1 - np.abs(Y - 360) / 190, 0, 1) * 0.55)
    layers = [(470, 190, 46, '#6b4f9c', '#f3a08f', 0.75, 0.0), (520, 240, 60, '#3c3a86', '#b56f9a', 0.6, 0.28), (600, 300, 84, '#1b2058', '#4d3f86', 0.5, 0.5), (720, 250, 118, '#0a0f33', '#161a4a', 0.4, 0.6)]
    for li, (base, hmax, bw, col, hz, k, lit) in enumerate(layers):
        boxes = []
        x = -30.0
        while x < W + 30:
            w = bw * rng.uniform(0.6, 1.25); h = hmax * rng.uniform(0.28, 1.0) ** 1.1
            if li == 3:
                h *= 0.45 + 0.75 * min(1, abs(x - 1120) / 620)
            boxes.append((x, base - h, w, rng.random())); x += w + rng.choice([0, 0, 2, 6])

        def draw(d):
            for bx, by, w, kind in boxes:
                d.rectangle([bx * S, by * S, (bx + w) * S, H * S], fill=255)
                if kind < 0.22:
                    d.rectangle([(bx + w * 0.18) * S, (by - 16) * S, (bx + w * 0.82) * S, by * S], fill=255); d.rectangle([(bx + w * 0.34) * S, (by - 30) * S, (bx + w * 0.66) * S, by * S], fill=255)
                elif kind < 0.36:
                    d.polygon([(bx * S, by * S), ((bx + w / 2) * S, (by - w * 0.6) * S), ((bx + w) * S, by * S)], fill=255)
                if kind < 0.3 or kind > 0.88:
                    c = (bx + w / 2) * S; d.line([(c, by * S), (c, (by - rng.uniform(34, 74)) * S)], fill=255, width=2 * S)
        tops = np.full(W, float(base - hmax * 0.7), np.float32)
        img = layer(img, mask(draw), col, col, tops, 330, hz, k)
        if lit:
            win = np.zeros((H, W), np.float32); warm = np.zeros((H, W), np.float32)
            cw, ch, ww, wh = [(0, 0, 0, 0), (7, 10, 3, 4), (10, 14, 4, 6), (14, 19, 6, 9)][li]
            for bx, by, w, kind in boxes:
                style = rng.random()
                for yy in np.arange(by + ch * 0.8, min(H, base + 260), ch):
                    on = rng.random() < 0.06
                    for xx in np.arange(bx + cw * 0.6, bx + w - ww - 2, cw):
                        if on or rng.random() < lit * (0.25 + 0.75 * style):
                            x0, y0 = int(xx), int(yy)
                            if 0 <= x0 < W - ww and y0 < H - wh:
                                v = rng.uniform(0.35, 1.0); win[y0:y0 + wh, x0:x0 + ww] = v; warm[y0:y0 + wh, x0:x0 + ww] = rng.random() < 0.82
            win = win * mask(draw) if False else win
            c = np.where(warm[..., None] > 0.5, rgb('#ffc978'), rgb('#9fd8ff'))
            img = mix(img, c, win * [0, 0.55, 0.8, 0.92][li])
            img = add(img, rgb('#ff9f5c'), gaussian_filter(win, 9) * 0.22)
    save('city', bloom(img, 0.82, 12, 0.35), rng)


def dawn(rng):
    img = sky([(0, '#4a86d8'), (0.3, '#9cc3ee'), (0.46, '#ffd9c2'), (0.56, '#ffe9a8'), (1, '#fff3d6')])
    sx, sy = 1100, 372
    img = screen(img, rgb('#ffdf9a'), blob(sx, sy, 520, 1.2) * 0.85)
    img = screen(img, rgb('#fff2c8'), rays(sx, sy, rng, 28, 1.5) * blob(sx, sy, 720, 1.6) * 0.4)
    img = mix(img, rgb('#ffffff'), disc(sx, sy, 58, 3))
    img = mix(img, rgb('#fff3ea'), clouds(rng, 1, 3, 0.3, 3.4, 0.52, 3) * np.clip(1 - np.abs(Y - 170) / 190, 0, 1) * 0.75)
    x = np.arange(W)
    for i, (b, a, c, top, hz) in enumerate([(420, 170, 4, '#8fa6d6', '#ffe0c8'), (500, 190, 4, '#5f7dbb', '#f6cfc8'), (600, 150, 3, '#37558f', '#cfb6cf')]):
        r = line1d(rng, b, a, c, 7, 0.52, 1)
        img = layer(img, below(r), top, top, r, 200, hz, 0.95)
        n = fbm(rng, 4 + i, 6, 0.5, 1.3)
        n = (n - n.mean()) / n.std()
        sea = b + 66 + i * 14
        a2 = np.clip((Y - sea + n * 26) / 22, 0, 1)
        sh = np.clip(0.5 + n * 0.28 + (gaussian_filter(n, 6) - np.roll(gaussian_filter(n, 6), 10, 0)) * 3.0, 0, 1)
        img = mix(img, ramp(sh, [(0, '#b9b3da'), (0.45, '#f5cfcf'), (0.8, '#fff0d8'), (1, '#ffffff')]), a2 * 0.96)
    img = screen(img, rgb('#ffe6ae'), blob(sx, sy + 60, 480, 1.5, 230) * 0.35)
    img = mix(img, rgb('#3b4f86'), mask(lambda d: birds(d, [(820, 262, 20), (874, 236, 15), (905, 276, 12), (1330, 250, 14)])) * 0.8)
    save('dawn', bloom(img, 0.9, 24, 0.2), rng)


def constel(rng):
    img = sky([(0, '#040824'), (0.4, '#101a4e'), (0.68, '#3a2f7d'), (0.8, '#8a4d96'), (1, '#c96a94')])
    ax = ((Y - 250) + (X - 1000) * 0.55) / 1.14
    core = np.exp(-(ax / 120) ** 2)
    n = np.clip((fbm(rng, 3, 7, 0.9, 1.0, fall=0.58) - 0.42) * 4, 0, 1)
    dust = np.clip((fbm(rng, 5, 7, 0.9, 1.0, fall=0.6) - 0.5) * 6, 0, 1) * np.exp(-((ax + 16) / 46) ** 2)
    img = screen(img, rgb('#6a7dff'), np.exp(-(ax / 230) ** 2) * 0.32 * (0.5 + n))
    img = screen(img, rgb('#ffc7e4'), core * n * 0.55)
    img = screen(img, rgb('#fff1cf'), np.exp(-(ax / 60) ** 2) * n ** 1.6 * 0.6)
    img = mix(img, rgb('#171846'), gaussian_filter(dust, 3) * 0.42)
    img = stars(img, rng, 1500, 560, True, 14)
    f = np.zeros((H, W), np.float32)
    for _ in range(2600):
        t = rng.uniform(-900, 900); o = rng.normal(0, 75)
        px, py = int(1000 + t * 0.876 + o * 0.48), int(250 - t * 0.482 + o * 0.876)
        if 0 <= px < W and 0 <= py < 540:
            f[py, px] = rng.uniform(0.2, 0.9)
    img = add(img, rgb('#fff4e6'), f * 0.7 + gaussian_filter(f, 0.8) * 1.1)
    tx, ty = X - 760, Y - 150
    along = (tx * -0.9 + ty * 0.43); across = np.abs(tx * 0.43 + ty * 0.9)
    tail = np.clip(1 - along / 230, 0, 1) ** 2 * (along > 0) * np.exp(-(across / (1.3 + 1.6 * np.clip(1 - along / 230, 0, 1))) ** 2)
    img = add(img, rgb('#eaf2ff'), tail * 1.1 + blob(760, 150, 5))
    for b, a, c, top, hz, k in [(560, 130, 4, '#4a3577', '#b5628f', 0.7), (620, 110, 4, '#241d55', '#5b3b7a', 0.6)]:
        r = line1d(rng, b, a, c, 7, 0.52, 1)
        img = layer(img, below(r), top, top, r, 150, hz, k)
    r = line1d(rng, 715, 50, 2) - 70 * np.exp(-((np.arange(W) - 1250) / 230) ** 2)
    r4 = r + 400 * np.exp(-((np.arange(W) - 1190) / 170.0) ** 8)
    img = layer(img, np.maximum(forest_mask(rng, r4, 40, 120, 30), below(r)), '#080a26', '#080a26', r)
    gx = 1235; gy = r[gx] - 2

    def camp(d):
        P = lambda a, b: ((gx + a) * S, (gy + b) * S)
        d.polygon([P(-190, 14), P(-118, -62), P(-46, 14)], fill=255)
        for dx, s in ((14, 1.0), (52, 0.86)):
            d.ellipse([*P(dx - 9 * s, -50 * s), *P(dx + 9 * s, -32 * s)], fill=255)
            d.polygon([P(dx - 12 * s, 12), P(dx - 9 * s, -32 * s), P(dx + 9 * s, -32 * s), P(dx + 13 * s, 12)], fill=255)
    img = mix(img, rgb('#060820'), mask(camp))
    tent = mask(lambda d: d.polygon([((gx - 172) * S, (gy + 12) * S), ((gx - 118) * S, (gy - 50) * S), ((gx - 100) * S, (gy + 12) * S)], fill=255))
    img = mix(img, ramp(np.clip((Y - gy + 50) / 62, 0, 1), [(0, '#ff9d4d'), (1, '#ffe0a0')]), tent)
    img = screen(img, rgb('#ff9f4d'), blob(gx - 130, gy - 10, 90, 1.2) * 0.6)
    save('constel', bloom(img, 0.85, 14, 0.25), rng)


def legendary(rng):
    img = sky([(0, '#3a1560'), (0.25, '#8a2f86'), (0.45, '#f07a6a'), (0.6, '#ffc766'), (1, '#ffe9b0')])
    sx, sy = 1120, 330
    img = screen(img, rgb('#ffd56b'), blob(sx, sy, 560, 1.15) * 0.9)
    img = screen(img, rgb('#fff0b8'), rays(sx, sy, rng, 34, 1.2) * blob(sx, sy, 900, 1.8) * 0.65)
    img = mix(img, rgb('#fffdf0'), disc(sx, sy, 128, 4) * 0.9)
    img = mix(img, rgb('#ffe2c4'), clouds(rng, 1, 3, 0.35, 3, 0.52, 3) * np.clip(1 - np.abs(Y - 190) / 230, 0, 1) * 0.7)

    def island(d, cx, cy, w, h):
        P = lambda a, b: ((cx + a) * S, (cy + b) * S)
        top = [P(-w + 2 * w * t, -6 * np.sin(np.pi * t)) for t in np.linspace(0, 1, 16)]
        bot = [P(w - 2 * w * t, h * np.sin(np.pi * t) ** 0.8 * rng.uniform(0.72, 1.1)) for t in np.linspace(0.02, 0.98, 19)]
        d.polygon(top + bot, fill=255)

    def castle(d, cx, cy, k):
        P = lambda a, b: ((cx + a * k) * S, (cy + b * k) * S)
        for a, w, h in [(-86, 15, 92), (-54, 13, 132), (-22, 17, 182), (18, 20, 238), (58, 14, 158), (88, 15, 108)]:
            d.rectangle([*P(a - w, -h), *P(a + w, 8)], fill=255)
            d.rectangle([*P(a - w - 4, -h - 5), *P(a + w + 4, -h + 5)], fill=255)
            d.polygon([P(a - w - 5, -h - 4), P(a, -h - w * 3.5), P(a + w + 5, -h - 4)], fill=255)
            d.line([P(a, -h - w * 3.4), P(a, -h - w * 3.4 - 15)], fill=255, width=2 * S)
            d.polygon([P(a, -h - w * 3.4 - 15), P(a + 17, -h - w * 3.4 - 10), P(a, -h - w * 3.4 - 5)], fill=255)
        d.rectangle([*P(-104, -60), *P(104, 10)], fill=255)
    far = mask(lambda d: (island(d, 800, 350, 62, 60), island(d, 1420, 290, 82, 76), [pine(d, 800 + i * 17, 350, 34, rng) for i in (-2, -1, 1, 2)], [pine(d, 1420 + i * 18, 290, 42, rng) for i in (-3, -2, 0, 2, 3)]))
    img = mix(img, ramp(np.clip((Y - 250) / 180, 0, 1), [(0, '#b45a7d'), (1, '#f0a06f')]), far * 0.95)
    main = mask(lambda d: (castle(d, 1120, 452, 1.0), island(d, 1120, 452, 215, 190), [pine(d, 1120 + i, 455, rng.uniform(40, 66), rng) for i in (-196, -176, -158, -138, -122, 122, 140, 158, 180, 198)]))
    img = mix(img, ramp(np.clip((Y - 180) / 420, 0, 1), [(0, '#6b2a6e'), (0.55, '#8d3a6d'), (1, '#f0925f')]), main)
    rim = np.clip(main - np.roll(main, 3, 1), 0, 1)
    img = add(img, rgb('#ffd98a'), gaussian_filter(rim, 1.0) * 0.75)
    win = mask(lambda d: [d.ellipse([(1120 + a - 3.2) * S, (452 - b - 6) * S, (1120 + a + 3.2) * S, (452 - b + 6) * S], fill=255) for a, b in [(-54, 104), (-22, 152), (-22, 118), (18, 206), (18, 172), (18, 138), (58, 130), (88, 84), (-86, 70), (58, 98)]] + [d.pieslice([1104 * S, 408 * S, 1136 * S, 492 * S], 180, 360, fill=255)])
    img = mix(img, rgb('#fff0b0'), win); img = add(img, rgb('#ffb84d'), gaussian_filter(win, 7) * 0.9)
    for i, (sea, k) in enumerate([(545, 5), (625, 4), (705, 3)]):
        n = fbm(rng, k, 6, 0.5, 1.3); n = (n - n.mean()) / n.std(); g = gaussian_filter(n, 6)
        sh = np.clip(0.5 + n * 0.28 + (g - np.roll(g, 10, 0)) * 3.0, 0, 1)
        img = mix(img, ramp(sh, [(0, ['#c9647d', '#a8507f', '#7a3a7a'][i]), (0.5, ['#ffb184', '#f08a7c', '#c9607f'][i]), (1, ['#fff1c9', '#ffd8a4', '#ffb58e'][i])]), np.clip((Y - sea + n * 28) / 24, 0, 1) * 0.97)
    img = mix(img, rgb('#5a2464'), mask(lambda d: birds(d, [(900, 240, 18), (948, 214, 13), (1310, 200, 15), (1350, 226, 11)])) * 0.85)
    save('legendary', bloom(img, 0.86, 24, 0.3), rng)


SCENES = dict(forest=forest, sunset=sunset, ocean=ocean, space=space, dojo=dojo, synth=synth, aurora=aurora, city=city, dawn=dawn, constel=constel, legendary=legendary)
if __name__ == '__main__':
    for i, (name, fn) in enumerate(SCENES.items()):
        if not sys.argv[1:] or name in sys.argv[1:]:
            fn(np.random.default_rng(100 + i))
