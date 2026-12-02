"""
Export the chosen corrected photos to public/images for the website.
usage: export_web.py <corrected_root> <public_images_dir>
Files in the corrected root are named "<NNN>_<original>.jpg" (NNN = sheet number).
"""
import glob, os, sys
from PIL import Image

PICKS = {
    # hotel
    "hotel/fasada": "195", "hotel/lobi": "087", "hotel/lobi-2": "092", "hotel/recepcija": "164",
    "hotel/hodnik": "096", "hotel/hodnik-2": "097",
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
    # rooms used by room types
    "sobe/standard-1": "213", "sobe/standard-2": "214", "sobe/standard-3": "216",
    "sobe/sauna-1": "108", "sobe/sauna-2": "109", "sobe/sauna-3": "110",
    "sobe/trokrevetna-1": "134", "sobe/trokrevetna-2": "131", "sobe/trokrevetna-3": "135",
    "sobe/deluxe-1": "045", "sobe/deluxe-2": "044", "sobe/deluxe-3": "046",
    "sobe/premium-1": "154", "sobe/premium-2": "156", "sobe/premium-3": "152",
    "sobe/junior-1": "063", "sobe/junior-2": "067", "sobe/junior-3": "065",
    "sobe/spa-apartman-1": "055", "sobe/spa-apartman-2": "057", "sobe/spa-apartman-3": "053",
    "sobe/royal-1": "079", "sobe/royal-2": "072", "sobe/royal-3": "082",
    "sobe/predsednicki-1": "031", "sobe/predsednicki-2": "028", "sobe/predsednicki-3": "030",
    "sobe/beli-apartman-1": "137", "sobe/beli-apartman-2": "140", "sobe/beli-apartman-3": "141",
    # more rooms for the gallery
    "sobe/crvena": "004", "sobe/plava": "024", "sobe/bordo": "058", "sobe/zelena": "051",
    "sobe/maslinasta": "099", "sobe/siva": "103", "sobe/oslikana": "114", "sobe/ljubicasta": "119",
    "sobe/singl": "127", "sobe/belo-crna": "146", "sobe/crno-zlatna": "200", "sobe/zlatno-bela": "069",
    "sobe/studio-kuhinja": "208", "sobe/srebrna": "218", "sobe/kupatilo": "204", "sobe/kupatilo-mozaik": "159",
}

src, dst = sys.argv[1], sys.argv[2]
total = 0
for name, num in PICKS.items():
    f = glob.glob(os.path.join(src, "*", f"{num}_*.jpg"))
    assert len(f) == 1, (num, f)
    im = Image.open(f[0]).convert("RGB")
    im.thumbnail((2200, 2200), Image.LANCZOS)
    out = os.path.join(dst, name + ".jpg")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    im.save(out, quality=80, optimize=True, progressive=True)  # no EXIF/GPS is written
    total += os.path.getsize(out)
print(f"{len(PICKS)} photos, {total/1e6:.1f} MB")
