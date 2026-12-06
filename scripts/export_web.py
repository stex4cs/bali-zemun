"""
Export the chosen corrected photos to public/images for the website.
usage: export_web.py <corrected_root> <public_images_dir>
Files in the corrected root are named "<NNN>_<original>.jpg" (NNN = sheet number).

Images are exported at up to 2800 px (sharp on retina screens at full width),
sharpened at their final size and saved at high JPEG quality. No EXIF/GPS is written.
"""
import glob, os, sys
from PIL import Image, ImageFilter, ImageOps

MAX_SIDE = 2800
QUALITY = 88

PICKS = {
    # hotel — entrance, reception, lobby, hallways
    "hotel/fasada": "195", "hotel/recepcija": "164", "hotel/lobi": "087", "hotel/lobi-2": "092",
    "hotel/lobi-3": "093", "hotel/lobi-4": "091", "hotel/lobi-5": "090", "hotel/lobi-6": "178",
    "hotel/jedrenjak": "162", "hotel/jedrenjak-2": "163",
    "hotel/hodnik": "096", "hotel/hodnik-2": "097", "hotel/hodnik-3": "094", "hotel/hodnik-4": "098",
    "hotel/hodnik-5": "122", "hotel/hodnik-6": "123", "hotel/hodnik-7": "124",
    # wellness — pool with the sky ceiling
    "wellness/bazen": "019", "wellness/bazen-slap": "017", "wellness/bazen-lezaljke": "010",
    "wellness/bazen-palma": "016", "wellness/bazen-lounge": "021", "wellness/bazen-2": "012",
    "wellness/bazen-3": "014",
    # (the cave pool, folder 15, belongs to the Caesar Palace suite — exported with the rooms, never as public spa)
    "wellness/spa-ulaz": "211", "wellness/masaze": "212",
    # gym
    "teretana/ring": "036", "teretana/ring-odozgo": "043", "teretana/dzak": "040", "teretana/ring-2": "039",
    # dining
    "restoran/sala": "173", "restoran/sala-2": "175", "restoran/sala-3": "165", "restoran/kamin": "168",
    "restoran/sto": "181", "restoran/sto-2": "183", "restoran/bar": "185",
}

# Room photos: EVERY photo of each sorted room folder (as the hotel asked), exported to
# public/images/sobe/<NN>/<nnn>.jpg, plus a manifest the site reads (src/content/room-photos.json).
ROOM_FOLDERS = ["15", "03", "04", "05", "06", "07", "08", "09", "10", "11", "18", "19", "20", "21", "22",
                "23", "24", "25", "26", "27", "28", "29", "30", "31", "32", "33", "34"]
# Photos with a finger/hand in frame — never published.
SKIP = {"003", "056", "104", "106", "111", "121", "215", "088", "170"}
# Photo shown first for a folder (the best overview shot).
LEAD = {"15": "191", "03": "055", "04": "031", "05": "004", "06": "024", "07": "045", "08": "051", "09": "058",
        "10": "218", "11": "204", "18": "079", "19": "137", "20": "208", "21": "063", "22": "069",
        "23": "099", "24": "103", "25": "108", "26": "114", "27": "119", "28": "127", "29": "134",
        "30": "146", "31": "154", "32": "200", "33": "213", "34": "220"}
# Near-duplicate threshold: photos of the same scene shot twice (aligned correlation >= this) are dropped.
DUP_NCC = 0.5
ROOM_SIDE = 2200

_orb = None


def _small(path):
    import cv2
    im = cv2.imread(path, cv2.IMREAD_GRAYSCALE)
    h, w = im.shape
    return cv2.resize(im, (320, int(h * 320 / w)), interpolation=cv2.INTER_AREA)


def near_duplicate(a, b):
    """True when b shows the same scene as a from (almost) the same spot."""
    import cv2
    import numpy as np
    global _orb
    _orb = _orb or cv2.ORB_create(1500)
    A, B = _small(a), _small(b)
    h = min(A.shape[0], B.shape[0])
    A, B = A[:h], B[:h]
    ka, da = _orb.detectAndCompute(A, None)
    kb, db = _orb.detectAndCompute(B, None)
    if da is None or db is None:
        return False
    m = cv2.BFMatcher(cv2.NORM_HAMMING, crossCheck=True).match(da, db)
    if len(m) < 10:
        return False
    pa = np.float32([ka[x.queryIdx].pt for x in m])
    pb = np.float32([kb[x.trainIdx].pt for x in m])
    M, _ = cv2.estimateAffinePartial2D(pa, pb, ransacReprojThreshold=3)
    if M is None:
        return False
    warped = cv2.warpAffine(A, M, (B.shape[1], B.shape[0]))
    mask = cv2.warpAffine(np.ones_like(A), M, (B.shape[1], B.shape[0])) > 0
    if mask.mean() < 0.7:
        return False
    return float(np.corrcoef(warped[mask].astype(float), B[mask].astype(float))[0, 1]) >= DUP_NCC


# Photos taken from folders whose files keep their original names (not NNN_ prefixed).
EXTRA = {
    "wellness/tretmani/masaza-za-dvoje": "35_MASAZE_IZNUTRA/1000205309.jpg",
    "wellness/tretmani/masaza-za-dvoje-2": "35_MASAZE_IZNUTRA/1000205302.jpg",
    "wellness/tretmani/masaza": "35_MASAZE_IZNUTRA/1000205290.jpg",
    "wellness/tretmani/zlatna-maska": "35_MASAZE_IZNUTRA/1000205316.jpg",
    "wellness/tretmani/maderoterapija": "35_MASAZE_IZNUTRA/1000205325.jpg",
    "wellness/tretmani/tretman-lica": "35_MASAZE_IZNUTRA/1000205328.jpg",
    "wellness/tretmani/salon": "35_MASAZE_IZNUTRA/1000205293.jpg",
    "wellness/tretmani/presoterapija": "35_MASAZE_IZNUTRA/1000205303.jpg",
}


def export_extra(src, dst):
    for name, rel in EXTRA.items():
        export(os.path.join(src, rel), os.path.join(dst, name + ".jpg"))


def export(src_file, out, side=MAX_SIDE):
    im = ImageOps.exif_transpose(Image.open(src_file)).convert("RGB")
    im.thumbnail((side, side), Image.LANCZOS)
    # sharpen at the final size: fine detail, low threshold so walls/skin stay clean
    im = im.filter(ImageFilter.UnsharpMask(radius=1.1, percent=70, threshold=3))
    os.makedirs(os.path.dirname(out), exist_ok=True)
    im.save(out, quality=QUALITY, optimize=True, progressive=True)


if __name__ == "__main__":
    src, dst = sys.argv[1], sys.argv[2]
    total = 0
    for name, num in PICKS.items():
        f = glob.glob(os.path.join(src, "*", f"{num}_*.jpg"))
        assert len(f) == 1, (num, f)
        out = os.path.join(dst, name + ".jpg")
        export(f[0], out)
        total += os.path.getsize(out)
    export_extra(src, dst)
    # rooms: whole folders
    import json, shutil
    shutil.rmtree(os.path.join(dst, "sobe"), ignore_errors=True)
    manifest = {}
    for key in ROOM_FOLDERS:
        folder = glob.glob(os.path.join(src, f"{key}_*"))
        assert len(folder) == 1, (key, folder)
        files = sorted(glob.glob(os.path.join(folder[0], "*.jpg")))
        nums = [os.path.basename(f)[:3] for f in files if os.path.basename(f)[:3] not in SKIP]
        lead = LEAD.get(key)
        if lead in nums:
            nums.remove(lead)
            nums.insert(0, lead)
        manifest[key] = []
        kept = []
        for n in nums:
            f = next(f for f in files if os.path.basename(f).startswith(n + "_"))
            if any(near_duplicate(k, f) for k in kept):
                print(f"  {key}: skip {n} (near-duplicate)")
                continue
            kept.append(f)
            out = os.path.join(dst, "sobe", key, n + ".jpg")
            export(f, out, ROOM_SIDE)
            total += os.path.getsize(out)
            manifest[key].append(f"/images/sobe/{key}/{n}.jpg")
    mpath = os.path.join(os.path.dirname(__file__), "..", "src", "content", "room-photos.json")
    with open(mpath, "w") as fh:
        json.dump(manifest, fh, indent=1)
    n_rooms = sum(len(v) for v in manifest.values())
    print(f"{len(PICKS)} photos + {n_rooms} room photos in {len(manifest)} folders, {total/1e6:.1f} MB")
