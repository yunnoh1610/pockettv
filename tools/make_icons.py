"""앱 아이콘 만들기: data/pockettv-sprites.json 의 비디(idle)를 보라 바탕에 그린다.
실행: python tools/make_icons.py"""
import json
import os
from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
spr = json.load(open(os.path.join(ROOT, 'data', 'pockettv-sprites.json'), encoding='utf-8'))
rows = spr['characters']['vidi']['happy']
pal = spr['palette']
os.makedirs(os.path.join(ROOT, 'icons'), exist_ok=True)


def hexrgb(h):
    h = h.lstrip('#')
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def bounds():
    xs, ys = [], []
    for y, r in enumerate(rows):
        for x, k in enumerate(r):
            if k != '.':
                xs.append(x); ys.append(y)
    return min(xs), min(ys), max(xs), max(ys)


def icon(size, pad_ratio, name, rounded=False):
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    top, bot = hexrgb('#7C6CD6'), hexrgb('#E2C0F2')
    for y in range(size):  # 바탕화면과 같은 보라 그라데이션
        t = y / max(1, size - 1)
        d.line([(0, y), (size, y)], fill=tuple(int(top[i] + (bot[i] - top[i]) * t) for i in range(3)) + (255,))
    if rounded:
        mask = Image.new('L', (size, size), 0)
        ImageDraw.Draw(mask).rounded_rectangle([0, 0, size - 1, size - 1], radius=size // 6, fill=255)
        img.putalpha(mask)
    x0, y0, x1, y1 = bounds()
    w, h = x1 - x0 + 1, y1 - y0 + 1
    cell = max(1, int(size * (1 - 2 * pad_ratio) / max(w, h)))
    ox = (size - w * cell) // 2
    oy = (size - h * cell) // 2
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1):
            k = rows[y][x]
            if k == '.' or k not in pal:
                continue
            d.rectangle([ox + (x - x0) * cell, oy + (y - y0) * cell, ox + (x - x0 + 1) * cell - 1, oy + (y - y0 + 1) * cell - 1], fill=hexrgb(pal[k]) + (255,))
    img.save(os.path.join(ROOT, 'icons', name))


icon(192, 0.14, 'icon-192.png', rounded=True)
icon(512, 0.14, 'icon-512.png', rounded=True)
icon(512, 0.24, 'maskable-512.png')        # 안드로이드 원형·물방울 마스크용 여백
icon(180, 0.16, 'apple-touch-icon.png')   # iOS 홈 화면 (모서리는 iOS가 깎음)
icon(32, 0.04, 'favicon-32.png')
print('icons ok')
