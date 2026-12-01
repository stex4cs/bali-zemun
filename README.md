# Bali Colosseum Hotel — bali.rs

Next.js 16 (App Router) + Tailwind CSS 4. Sajt je statičan i spreman za Vercel.

- Srpski (podrazumevano) na `/`, `/sobe`, `/restoran`…; engleski na `/en`, `/en/rooms`…
- Rute: `src/lib/routes.ts` + `src/proxy.ts`
- Podaci o hotelu (telefon, e-mail, adresa, link za rezervaciju): `src/lib/site.ts`
- Tekstovi: `src/content/` (sobe, ponude, udaljenosti, svi tekstovi stranica)
- Fotografije: `src/lib/images.ts`

## Pre puštanja u rad
1. Zameniti privremene fotografije (trenutno sa reference sajta) pravim slikama u `public/images/` i ažurirati `src/lib/images.ts`.
2. U `src/lib/site.ts` postaviti `PLACEHOLDER_MODE = false` (skida noindex i otvara robots.txt).
3. Proveriti e-mail adresu, veličine soba, ponude i udaljenosti (označeno sa TODO).
4. U `next.config.ts` ukloniti `remotePatterns` za privremene slike.

## Razvoj
```bash
pnpm install
pnpm dev
```
