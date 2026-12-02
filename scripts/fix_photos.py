"""
Straighten + tone-correct hotel photos (Galaxy S25 Ultra, 13 mm-equiv ultrawide).

Per image:
  1. EXIF orientation applied.
  2. Near-vertical line segments detected (LSD); camera pitch + roll estimated so those
     lines become truly vertical; corrected with a rotation homography H = K R K^-1.
  3. Cropped to the largest clean rectangle (no black borders).
  4. Gentle white balance, levels, shadow lift (CLAHE) and light sharpening.

usage: fix_photos.py <src_root> <dst_root> [report.tsv]
src_root contains sub-folders; the same structure is written to dst_root.
"""
import json
import math
import os
import sys
from concurrent.futures import ProcessPoolExecutor

import cv2
import numpy as np
from PIL import Image, ImageOps
from scipy.optimize import minimize

F_PX_AT_4000 = 1470.0  # focal length in pixels for a 4000 px wide frame (13 mm equiv ultrawide)
WORK = 1600  # long side used for line detection
# Exterior/architecture shots: verticals are corrected fully (standard for buildings).
FULL_CORRECTION = {"195", "196"}


def load(path):
    im = ImageOps.exif_transpose(Image.open(path)).convert("RGB")
    icc = Image.open(path).info.get("icc_profile")
    return np.asarray(im), icc


def K_for(w, h):
    f = F_PX_AT_4000 * max(w, h) / 4000.0
    return np.array([[f, 0, w / 2.0], [0, f, h / 2.0], [0, 0, 1.0]])


def rot(pitch, roll):
    p, r = math.radians(pitch), math.radians(roll)
    rx = np.array([[1, 0, 0], [0, math.cos(p), -math.sin(p)], [0, math.sin(p), math.cos(p)]])
    rz = np.array([[math.cos(r), -math.sin(r), 0], [math.sin(r), math.cos(r), 0], [0, 0, 1]])
    return rx @ rz


def homography(pitch, roll, w, h):
    K = K_for(w, h)
    H = K @ rot(pitch, roll) @ np.linalg.inv(K)
    # keep the image centre where it was
    c = H @ np.array([w / 2.0, h / 2.0, 1.0])
    c = c[:2] / c[2]
    T = np.array([[1, 0, w / 2.0 - c[0]], [0, 1, h / 2.0 - c[1]], [0, 0, 1]])
    return T @ H


def detect_verticals(rgb):
    h, w = rgb.shape[:2]
    s = WORK / max(w, h)
    small = cv2.resize(rgb, (round(w * s), round(h * s)), interpolation=cv2.INTER_AREA)
    gray = cv2.cvtColor(small, cv2.COLOR_RGB2GRAY)
    gray = cv2.createCLAHE(2.0, (8, 8)).apply(gray)
    lsd = cv2.createLineSegmentDetector()
    lines = lsd.detect(gray)[0]
    if lines is None:
        return np.zeros((0, 4)), s
    L = lines.reshape(-1, 4)
    dx, dy = L[:, 2] - L[:, 0], L[:, 3] - L[:, 1]
    length = np.hypot(dx, dy)
    ang = np.degrees(np.arctan2(dx, dy))  # 0 = vertical
    ang = (ang + 90) % 180 - 90
    keep = (np.abs(ang) < 30) & (length > 0.035 * small.shape[0])
    return L[keep] / s, s  # back to full-res coordinates


def residual_angles(params, segs, w, h):
    H = homography(params[0], params[1], w, h)
    p1 = np.c_[segs[:, :2], np.ones(len(segs))] @ H.T
    p2 = np.c_[segs[:, 2:], np.ones(len(segs))] @ H.T
    p1 = p1[:, :2] / p1[:, 2:3]
    p2 = p2[:, :2] / p2[:, 2:3]
    d = p2 - p1
    a = np.degrees(np.arctan2(d[:, 0], d[:, 1]))
    return (a + 90) % 180 - 90


def estimate(segs, w, h):
    if len(segs) < 6:
        return 0.0, 0.0, len(segs), None
    length = np.hypot(segs[:, 2] - segs[:, 0], segs[:, 3] - segs[:, 1])
    wts = length / length.sum()

    def cost(params, scale):
        a = residual_angles(params, segs, w, h)
        return float(np.sum(wts * np.log1p((a / scale) ** 2)))  # Cauchy (robust)

    # coarse grid, then refine
    best = min(
        ((p, r) for p in np.arange(-30, 30.1, 2) for r in np.arange(-8, 8.1, 1)),
        key=lambda pr: cost(pr, 4.0),
    )
    res = minimize(cost, best, args=(2.0,), method="Nelder-Mead", options={"xatol": 0.05, "fatol": 1e-6})
    pitch, roll = res.x
    a = residual_angles(res.x, segs, w, h)
    inliers = int(np.sum(np.abs(a) < 2.0))
    spread = float(np.sqrt(np.average(np.minimum(a, 5) ** 2, weights=wts)))
    return float(pitch), float(roll), inliers, spread


def largest_rect(mask, aspect):
    """Largest axis-aligned rectangle with the given aspect fully inside mask (bool)."""
    s = 600 / max(mask.shape)
    m = cv2.resize(mask.astype(np.uint8), (round(mask.shape[1] * s), round(mask.shape[0] * s)), interpolation=cv2.INTER_NEAREST)
    bad = (m == 0).astype(np.int32)
    I = np.pad(bad.cumsum(0).cumsum(1), ((1, 0), (1, 0)))
    H, W = m.shape

    def fits(hh):
        ww = int(round(hh * aspect))
        if hh < 2 or ww < 2 or hh > H or ww > W:
            return None
        S = I[hh:, ww:] - I[:-hh, ww:] - I[hh:, :-ww] + I[:-hh, :-ww]
        ys, xs = np.nonzero(S == 0)
        if len(ys) == 0:
            return None
        # prefer the most central placement
        cy, cx = (H - hh) / 2, (W - ww) / 2
        k = np.argmin((ys - cy) ** 2 + (xs - cx) ** 2)
        return xs[k], ys[k], ww, hh

    lo, hi, best = 2, H, None
    while lo <= hi:
        mid = (lo + hi) // 2
        r = fits(mid)
        if r:
            best, lo = r, mid + 1
        else:
            hi = mid - 1
    if best is None:
        return 0, 0, mask.shape[1], mask.shape[0]
    x, y, ww, hh = best
    return int(x / s) + 2, int(y / s) + 2, int(ww / s) - 4, int(hh / s) - 4


def tone(rgb):
    img = rgb.astype(np.float32) / 255.0
    # --- white balance (robust grey world, partial strength) ---
    mx, mn = img.max(2), img.min(2)
    lum = img.mean(2)
    sel = (lum > 0.15) & (lum < 0.92) & ((mx - mn) < 0.25)
    if sel.sum() > 1000:
        means = np.array([img[..., c][sel].mean() for c in range(3)])
        gains = means.mean() / means
        cast = means.max() / means.min()
        strength = 0.6 if cast < 1.12 else 0.85  # strong colour cast (blue LEDs) -> correct more
        gains = 1 + strength * (gains - 1)
        gains = np.clip(gains, 0.75, 1.35)
        img = img * gains
    # --- levels on luminance ---
    y = 0.2126 * img[..., 0] + 0.7152 * img[..., 1] + 0.0722 * img[..., 2]
    lo = min(np.percentile(y, 0.3), 0.05)
    hi = max(np.percentile(y, 99.7), 0.88)
    img = np.clip((img - lo) / (hi - lo), 0, 1)
    # --- shadow lift / local contrast (CLAHE on L, blended) ---
    u8 = (img * 255).astype(np.uint8)
    lab = cv2.cvtColor(u8, cv2.COLOR_RGB2LAB)
    l2 = cv2.createCLAHE(clipLimit=1.4, tileGridSize=(8, 8)).apply(lab[..., 0])
    lab[..., 0] = cv2.addWeighted(lab[..., 0], 0.55, l2, 0.45, 0)
    out = cv2.cvtColor(lab, cv2.COLOR_LAB2RGB)
    # --- light sharpening ---
    blur = cv2.GaussianBlur(out, (0, 0), 1.3)
    out = cv2.addWeighted(out, 1.3, blur, -0.3, 0)
    return out


def process(job):
    src, dst = job
    rgb, icc = load(src)
    h, w = rgb.shape[:2]
    segs, _ = detect_verticals(rgb)
    pitch, roll, inl, spread = estimate(segs, w, h)
    applied = inl >= 6 and abs(pitch) < 32 and abs(roll) < 10
    if applied:
        # Strong camera tilt: correct only part of it beyond 8 deg, so the room does
        # not look stretched (what interior photographers do by hand).
        ap = abs(pitch)
        if os.path.basename(src)[:3] in FULL_CORRECTION:
            pitch_used = pitch
        elif ap > 20:
            # deliberate high/low-angle shot (e.g. the ring seen from the gallery): keep the view, fix roll only
            pitch_used = 0.0
        else:
            pitch_used = math.copysign(ap if ap <= 8 else 8 + 0.5 * (ap - 8), pitch)
        H = homography(pitch_used, roll, w, h)
        out_w, out_h = w, h
        aspect = w / h
        cands = [aspect * f for f in (1.0, 0.9, 0.8)]
        if os.path.basename(src)[:3] in FULL_CORRECTION:
            # Expand the canvas so nothing (e.g. the top of the building) is cut off,
            # and allow a less panoramic crop.
            corners = np.array([[0, 0, 1], [w, 0, 1], [w, h, 1], [0, h, 1]], float) @ H.T
            corners = corners[:, :2] / corners[:, 2:3]
            x0, y0 = corners.min(0)
            x1, y1 = corners.max(0)
            H = np.array([[1, 0, -x0], [0, 1, -y0], [0, 0, 1]]) @ H
            out_w, out_h = int(math.ceil(x1 - x0)), int(math.ceil(y1 - y0))
            cands = [1.5, 1.6, 1.78]
        warped = cv2.warpPerspective(rgb, H, (out_w, out_h), flags=cv2.INTER_LANCZOS4, borderMode=cv2.BORDER_CONSTANT)
        mask = cv2.warpPerspective(np.full((h, w), 255, np.uint8), H, (out_w, out_h), flags=cv2.INTER_NEAREST) > 0
        best, score = None, -1
        for a in cands:
            x, y, ww, hh = largest_rect(mask, a)
            sc = ww * hh if os.path.basename(src)[:3] in FULL_CORRECTION else ww * hh * (1 - 0.12 * abs(math.log(a / aspect)) / math.log(1 / 0.8))
            if sc > score:
                best, score = (x, y, ww, hh), sc
        x, y, ww, hh = best
        rgb = warped[y : y + hh, x : x + ww]
    out = tone(rgb)
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    kw = {"quality": 92, "subsampling": 0}
    if icc:
        kw["icc_profile"] = icc
    Image.fromarray(out).save(dst, **kw)
    return {
        "file": os.path.relpath(dst),
        "pitch": round(pitch, 2),
        "roll": round(roll, 2),
        "lines": int(len(segs)),
        "inliers": inl,
        "applied": bool(applied),
        "size": f"{out.shape[1]}x{out.shape[0]}",
        "kept": round(out.shape[0] * out.shape[1] / (w * h), 3),
    }


if __name__ == "__main__":
    src_root, dst_root = sys.argv[1], sys.argv[2]
    jobs = []
    for d, _, files in os.walk(src_root):
        for f in sorted(files):
            if f.lower().endswith((".jpg", ".jpeg")):
                rel = os.path.relpath(os.path.join(d, f), src_root)
                jobs.append((os.path.join(d, f), os.path.join(dst_root, rel)))
    jobs.sort()
    with ProcessPoolExecutor(max_workers=8) as ex:
        results = list(ex.map(process, jobs))
    for r in results:
        print(json.dumps(r, ensure_ascii=False))
