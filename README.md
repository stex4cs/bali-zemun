# Bali Colosseum Hotel — bali.rs

Next.js 16 (App Router) + Tailwind CSS 4. Sajt je statičan i spreman za Vercel.

- Srpski (podrazumevano) na `/`, `/sobe`, `/restoran`…; engleski na `/en`, `/en/rooms`…
- Rute: `src/lib/routes.ts` + `src/proxy.ts`
- Podaci o hotelu (telefon, e-mail, adresa, link za rezervaciju): `src/lib/site.ts`
- Tekstovi: `src/content/` (sobe, ponude, udaljenosti, svi tekstovi stranica)
- Fotografije: `src/lib/images.ts`

## Fotografije
Prave fotografije hotela su u `public/images/` (registrovane u `src/lib/images.ts`).
- `scripts/fix_photos.py` ispravlja perspektivu, horizont i boje originala sa telefona.
- `scripts/export_web.py` izvozi izabrane slike za web (2200 px, bez EXIF/GPS).

## Pre puštanja u rad
1. Proveriti e-mail adresu, veličine soba, koja slika pripada kom tipu sobe, ponude i udaljenosti (označeno sa TODO).
2. U `src/lib/site.ts` postaviti `PLACEHOLDER_MODE = false` (skida noindex i otvara robots.txt).

## Razvoj
```bash
pnpm install
pnpm dev
```
