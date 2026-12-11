#!/usr/bin/env python3
"""Optimasi foto Yolan -> WebP. Pakai: python3 tools/optimize_images.py <folder-sumber> [folder-output]
Butuh: pip install pillow opencv-python-headless numpy
Menghapus tombol/ikon Instagram dari screenshot, crop thumbnail 4:5, dan memotong header/keyboard dari screenshot testimoni."""
import os, sys
import numpy as np, cv2
from PIL import Image, ImageOps, ImageChops

SRC = sys.argv[1] if len(sys.argv) > 1 else "src"
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets", "img")
P, T = f"{SRC}/foto portofolio - Copy", f"{SRC}/foto testimoni"
os.makedirs(OUT, exist_ok=True)

def save(im, name, w, q, fmt="WEBP"):
    im = im.convert("RGB")
    if im.width > w: im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    if fmt == "WEBP": im.save(f"{OUT}/{name}.webp", "WEBP", quality=q, method=6)
    else: im.save(f"{OUT}/{name}.jpg", "JPEG", quality=q, optimize=True, progressive=True)

def ig_clean(path, arrow=None, bottom=0.0, border=0):
    im = cv2.imread(path); h, w = im.shape[:2]
    if arrow:
        m = np.zeros((h, w), np.uint8); cv2.circle(m, (int(arrow[0]*w), int(arrow[1]*h)), int(.05*w), 255, -1)
        im = cv2.inpaint(im, m, 6, cv2.INPAINT_TELEA)
    im = im[border:h - border - int(h*bottom), border:w - border]
    return Image.fromarray(cv2.cvtColor(im, cv2.COLOR_BGR2RGB))

op = lambda f: ImageOps.exif_transpose(Image.open(f))
GALLERY = [  # nama, sumber, fokus vertikal thumbnail (0 atas - 1 bawah)
 ("akad-1",    lambda: op(f"{P}/portofolio 2 akad.jpg"), .15),
 ("resepsi-1", lambda: op(f"{P}/portofolio 1 resepsi.jpg"), .30),
 ("resepsi-2", lambda: op(f"{P}/portofolio 4 resepsi.jpg"), .30),
 ("resepsi-3", lambda: op(f"{P}/portofolio 6 resepsi.jpg"), .35),
 ("wisuda-1",  lambda: op(f"{P}/portofolio 3 wisuda.jpg"), .30),
 ("party-1",   lambda: op(f"{P}/portofolio 5 party.jpg"), .30),
 ("hairdo-1",  lambda: ig_clean(f"{P}/foto 1.png", None, 0, 12), .40),
 ("hairdo-2",  lambda: ig_clean(f"{P}/foto 2.png", (.954, .508), .07), .12),
 ("hairdo-3",  lambda: ig_clean(f"{P}/foto 3.png", (.978, .505), .07), .30),
]
for name, load, fy in GALLERY:
    im = load()
    save(ImageOps.fit(im, (640, 800), Image.LANCZOS, centering=(.5, fy)), f"{name}-640", 640, 76)
    save(im, f"{name}-1200", 1200, 80)

hero = op(f"{P}/portofolio 2 akad.jpg")
for w in (640, 1100): save(ImageOps.fit(hero, (w, round(w*4/3)), Image.LANCZOS, centering=(.5, .1)), f"hero-{w}", w, 78)
save(op(f"{P}/foto profile.jpg"), "yolan", 800, 78)

lg = Image.open(f"{P}/logo.png").convert("RGB"); a = np.array(lg)
ys, xs = np.where(a.min(axis=2) < 240); pad = 40
full = lg.crop((max(xs.min()-pad, 0), max(ys.min()-pad, 0), xs.max()+pad, ys.max()+pad)); save(full, "logo", 720, 82)
mark = lg.crop((1040, 180, 1780, 920)); save(mark, "mark", 160, 85)
mark.resize((180, 180), Image.LANCZOS).save(f"{OUT}/apple-touch-icon.png")
og = Image.new("RGB", (1200, 630), (251, 246, 240)); f = full.copy(); f.thumbnail((540, 440)); box = (50, (630-f.height)//2)
og.paste(ImageChops.multiply(f, og.crop((*box, box[0]+f.width, box[1]+f.height))), box)
og.paste(ImageOps.fit(hero, (504, 630), Image.LANCZOS, centering=(.5, .1)), (696, 0)); save(og, "og", 1200, 82, "JPEG")

CROPS = [(.035,.56), (.125,.885), (.045,1), (.14,.86), (.14,.905), (.17,.63)]  # potong header nama, keyboard, menu
for i, (t, b) in enumerate(CROPS, 1):
    im = Image.open(f"{T}/testimoni {i}.jpg"); w, h = im.size; c = im.crop((0, int(h*t), w, int(h*b)))
    save(c, f"t{i}-480", 480, 70); save(c, f"t{i}-1000", 1000, 74)
print("selesai")
