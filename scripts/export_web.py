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
    # bathrooms
    "sobe/kupatilo": "204", "sobe/kupatilo-mozaik": "159", "sobe/kupatilo-2": "151", "sobe/kupatilo-3": "061",
}

# Every room/suite (one entry per physical interior) -> sobe/<id>-<n>.jpg
INTERIORS = {
    "spa-apartman": ["055", "057", "053", "054"],
    "apartman-baldahin": ["031", "028", "030", "026"],
    "zlatni-apartman": ["079", "072", "082", "083"],
    "beli-apartman": ["137", "140", "141", "143"],
    "studio": ["208", "205", "206", "210"],
    "kamena": ["063", "067", "065", "068"],
    "crvena": ["004", "007", "009", "006"],
    "plava": ["024", "023", "025"],
    "bordo": ["058", "060", "059"],
    "crno-zlatna": ["045", "044", "046", "049"],
    "stuko": ["200", "197", "198", "201"],
    "zlatno-bela": ["069", "070", "071"],
    "srebrna": ["218", "219", "001"],
    "srebrno-bela": ["213", "214", "216", "217"],
    "maslinasta": ["099", "101", "102"],
    "siva": ["103", "105", "107"],
    "crni-krevet": ["108", "109", "110"],
    "oslikana": ["114", "113", "116"],
    "ljubicasta": ["119", "118", "120"],
    "dvokrevetna": ["127", "125", "128"],
    "belo-crna": ["134", "131", "135"],
    "belo-crna-fotelje": ["146", "145", "148"],
    "narandzasta": ["154", "156", "152", "155"],
    "zelena": ["051", "052"],
}
for rid, nums in INTERIORS.items():
    for i, n in enumerate(nums, 1):
        PICKS[f"sobe/{rid}-{i}"] = n


def export(src_file, out):
    im = Image.open(src_file).convert("RGB")
    im.thumbnail((MAX_SIDE, MAX_SIDE), Image.LANCZOS)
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
    print(f"{len(PICKS)} photos, {total/1e6:.1f} MB")
