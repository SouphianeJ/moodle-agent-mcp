#!/usr/bin/env python3
"""Draws the masks of the animation (which part of an illustration belongs to which joint) and finds the stars of the scenes.

    python3 masks.py        needs Pillow and numpy

Reads ../v6, writes site/public/brand/magicmood/motion/mask-*.png and site/data/hero-stars.json. The coordinates are pixels
of the illustrations seen at 1400 x 788; the joints that go with them are at the top of site/lib/motion/engine.ts.
A mask holds two pictures, one above the other: arm, tassel, cape (red, green, blue), then head, prop, glow.
"""
import json
from math import cos, pi, sin
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

HERE = Path(__file__).resolve().parent
SITE = HERE.parents[2]
OUT = SITE / 'public/brand/magicmood/motion'
SCENES = HERE.parent / 'v6/home'


def part(size, place, scale, points, blur, ramp=None):
    """A blurred polygon; with a ramp (from, to), it grows from 0 to full between the two points."""
    layer = Image.new('L', size, 0)
    if points:
        ImageDraw.Draw(layer).polygon([place(p) for p in points], fill=255)
    layer = layer.filter(ImageFilter.GaussianBlur(blur * scale))
    if ramp:
        (x0, y0), (x1, y1) = place(ramp[0]), place(ramp[1])
        y, x = np.mgrid[0:size[1], 0:size[0]]
        u = (((x - x0) * (x1 - x0) + (y - y0) * (y1 - y0)) / ((x1 - x0) ** 2 + (y1 - y0) ** 2)).clip(0, 1)
        layer = Image.fromarray((np.array(layer) * u * u * (3 - 2 * u)).astype('uint8'))
    return layer


def write_mask(name, size, origin, scale, parts):
    def place(p):
        return (p[0] - origin) * scale, p[1] * scale

    layers = [part(size, place, scale, *parts.get(k, ([], 1))) for k in ('arm', 'tassel', 'cape', 'head', 'prop', 'glow')]
    mask = Image.new('RGB', (size[0], size[1] * 2))
    mask.paste(Image.merge('RGB', layers[:3]), (0, 0))
    mask.paste(Image.merge('RGB', layers[3:]), (0, size[1]))
    mask.save(OUT / f'mask-{name}.png', optimize=True)


def write_pose(name, parts):
    write_mask(name, (384, 384), 306.25, 384 / 787.5, parts)


def tassel(x, top, bottom):
    return [(x - 46, top), (x + 46, top), (x + 46, bottom + 12), (x - 46, bottom + 12)], .8


def cape(top, bottom):
    return [(790, top), (1094, top), (1094, bottom), (790, bottom)], 6, ((835, 0), (1010, 0))


def find_stars(path, size, excluded, count):
    """The isolated bright points of the sky: x, y, brightness (0 to 1), 1 when the star is gold."""
    image = Image.open(path).convert('RGB').resize(size, Image.LANCZOS)
    grey = image.convert('L')
    light = np.array(grey).astype(float) - np.array(grey.filter(ImageFilter.GaussianBlur(14)))
    pixels = np.array(image)
    w, h = size
    for x0, y0, x1, y1 in excluded:
        light[int(y0 * h):int(y1 * h), int(x0 * w):int(x1 * w)] = 0
    stars = []
    while len(stars) < count:
        y, x = np.unravel_index(light.argmax(), light.shape)
        if light[y, x] < 45:
            break
        red, _, blue = pixels[max(y - 4, 0):y + 5, max(x - 4, 0):x + 5].mean((0, 1))
        stars.append([round(x / w, 4), round(y / h, 4), round(min(float(light[y, x]) / 170, 1), 2), int(red > blue)])
        light[max(y - 26, 0):y + 26, max(x - 26, 0):x + 26] = 0
    return stars


OUT.mkdir(parents=True, exist_ok=True)

write_pose('hello', {
    'arm': ([(300, 160), (486, 160), (487, 300), (498, 318), (519, 346), (523, 360), (528, 380), (532, 405), (536, 424), (526, 450), (510, 443), (494, 434), (470, 440), (300, 400)], .8),
    'tassel': tassel(932, 222, 346),
    'cape': cape(410, 730),
    'head': ([(300, -60), (1094, -60), (1094, 372), (900, 385), (800, 395), (530, 360), (490, 320), (487, 200), (300, 200)], 14),
})
write_pose('thinking', {
    'tassel': tassel(937, 222, 348),
    'cape': cape(410, 730),
    'prop': ([(300, 70), (465, 70), (484, 116), (516, 126), (515, 200), (490, 275), (465, 345), (300, 345)], 1),
    'head': ([(516, -60), (1094, -60), (1094, 372), (900, 385), (800, 395), (520, 395), (514, 200)], 14),
})
write_pose('magnifier', {
    'tassel': tassel(945, 235, 372),
    'cape': cape(385, 710),
    'head': ([(300, -60), (1094, -60), (1094, 385), (900, 395), (800, 405), (480, 395), (300, 395)], 22),
    'glow': ([(478 + 72 * cos(a * pi / 20), 270 + 78 * sin(a * pi / 20)) for a in range(40)], 3),
})
write_pose('security', {
    'tassel': tassel(942, 214, 333),
    'cape': cape(375, 705),
    'head': ([(300, -60), (1094, -60), (1094, 355), (900, 365), (800, 375), (620, 375), (560, 290), (300, 270)], 16),
    'glow': ([(487, 318), (590, 358), (588, 470), (545, 560), (486, 598), (425, 540), (392, 465), (392, 360)], 3),
})

scene = {
    'arm': ([(620, 40), (890, 40), (880, 230), (905, 330), (930, 400), (890, 420), (780, 420), (620, 330)], 16, ((915, 395), (850, 330))),
    'tassel': ([(1185, 222), (1320, 222), (1335, 385), (1180, 385)], 8, ((1245, 232), (1245, 285))),
    'cape': ([(1120, 360), (1380, 360), (1380, 620), (1120, 620)], 14, ((1120, 0), (1290, 0))),
    'head': ([(885, 60), (1320, 60), (1330, 370), (1160, 375), (1100, 392), (960, 370), (890, 310)], 18),
    'prop': ([(0, 420), (480, 420), (560, 700), (880, 720), (1330, 610), (1400, 500), (1400, 800), (0, 800)], 30, ((0, 430), (0, 640))),
    'glow': ([(700, 500), (860, 520), (930, 360), (1000, 500), (1200, 490), (1290, 600), (925, 690), (560, 660)], 36),
}
# The scenes only move in the teaser: their masks stay beside it, out of the files served by the site.
OUT = HERE / 'masks'
OUT.mkdir(exist_ok=True)
write_mask('hero-desktop', (700, 394), 0, .5, scene)


def portrait(p):
    """The portrait scene shows the same character, 0.92 times as large."""
    return (p[0] - 988) * .92 + 417, (p[1] - 415) * .92 + 875


mobile = {k: ([portrait(p) for p in v[0]], v[1], *[tuple(portrait(p) for p in r) for r in v[2:]]) for k, v in scene.items()}
mobile['prop'] = ([(0, 1120), (330, 1180), (740, 1100), (787, 1040), (787, 1400), (0, 1400)], 30, ((0, 1080), (0, 1260)))
write_mask('hero-mobile', (394, 700), 0, .5, mobile)

stars = {
    'hero-desktop': find_stars(SCENES / 'hero-home-book-desktop-primary-3840x2160.webp', (1920, 1080), [(.44, .08, 1, 1), (0, .52, 1, 1)], 40),
    'hero-mobile': find_stars(SCENES / 'hero-home-book-mobile-1440x2560.webp', (1080, 1920), [(0, .385, 1, 1)], 45),
}
(SITE / 'data/hero-stars.json').write_text(json.dumps(stars, separators=(',', ':')) + '\n')
