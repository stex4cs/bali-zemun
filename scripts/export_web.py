"""
Export the chosen corrected photos to public/images for the website.
usage: export_web.py <corrected_root> <public_images_dir>
Files in the corrected root are named "<NNN>_<original>.jpg" (NNN = sheet number).

Images are exported at up to 2800 px (sharp on retina screens at full width),
sharpened at their final size and saved at high JPEG quality. No EXIF/GPS is written.
"""
import glob, os, sys
from PIL import Image, ImageFilter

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
    "wellness/bazen-palma": "016", "wellness/bazen-lounge": "021",
    # wellness — cave pool
    "wellness/pecina": "191", "wellness/pecina-2": "186", "wellness/pecina-bazen": "085",
    "wellness/pecina-bazen-2": "074", "wellness/pecina-djakuzi": "190", "wellness/pecina-lounge": "076",
    "wellness/spa-ulaz": "211",
    # gym
    "teretana/ring": "036", "teretana/ring-odozgo": "043", "teretana/dzak": "040", "teretana/ring-2": "039",
    # dining
    "restoran/sala": "173", "restoran/sala-2": "175", "restoran/sala-3": "165", "restoran/kamin": "168",
    "restoran/sto": "181", "restoran/sto-2": "183", "restoran/bar": "185",
}

# Room photos: EVERY photo of each sorted room folder (as the hotel asked), exported to
# public/images/sobe/<NN>/<nnn>.jpg, plus a manifest the site reads (src/content/room-photos.json).
ROOM_FOLDERS = ["03", "04", "05", "06", "07", "08", "09", "10", "11", "18", "19", "20", "21", "22",
                "23", "24", "25", "26", "27", "28", "29", "30", "31", "32", "33"]
# Photos with a finger/hand in frame — never published.
SKIP = {"003", "056", "104", "106", "111", "121", "215", "088", "170"}
# Photo shown first for a folder (the best overview shot).
LEAD = {"03": "055", "04": "031", "05": "004", "06": "024", "07": "045", "08": "051", "09": "058",
        "10": "218", "11": "204", "18": "079", "19": "137", "20": "208", "21": "063", "22": "069",
        "23": "099", "24": "103", "25": "108", "26": "114", "27": "119", "28": "127", "29": "134",
        "30": "146", "31": "154", "32": "200", "33": "213"}
ROOM_SIDE = 2200

def export(src_file, out, side=MAX_SIDE):
    im = Image.open(src_file).convert("RGB")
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
        for n in nums:
            f = next(f for f in files if os.path.basename(f).startswith(n + "_"))
            out = os.path.join(dst, "sobe", key, n + ".jpg")
            export(f, out, ROOM_SIDE)
            total += os.path.getsize(out)
            manifest[key].append(f"/images/sobe/{key}/{n}.jpg")
    mpath = os.path.join(os.path.dirname(__file__), "..", "src", "content", "room-photos.json")
    with open(mpath, "w") as fh:
        json.dump(manifest, fh, indent=1)
    n_rooms = sum(len(v) for v in manifest.values())
    print(f"{len(PICKS)} photos + {n_rooms} room photos in {len(manifest)} folders, {total/1e6:.1f} MB")
