import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/routes";
import { fromPrice, type Room } from "@/content/rooms";
import { persons, ui } from "@/content/copy";
import { Photo } from "./Photo";
import { IconBed, IconGuests } from "./Icons";
import { Money, RatesNote } from "./Money";

export function RoomMeta({ room, lang, className = "" }: { room: Room; lang: Locale; className?: string }) {
  return (
    <ul className={`flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.8rem] text-muted ${className}`}>
      <li className="flex items-center gap-2">
        <IconGuests width={16} height={16} /> {room.guests > 1 ? `${ui.upTo[lang]} ` : ""}
        {persons(room.guests, lang)}
      </li>
      <li className="flex items-center gap-2">
        <IconBed width={16} height={16} /> {room.beds[lang]}
      </li>
    </ul>
  );
}

export function RoomCard({ room, lang, sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 85vw" }: { room: Room; lang: Locale; sizes?: string }) {
  const url = href(lang, "rooms", room.slug);
  return (
    <article className="group flex h-full flex-col">
      <Link href={url} className="relative block aspect-[4/5] overflow-hidden" tabIndex={-1} aria-hidden>
        <Photo
          photo={room.photos[0]}
          lang={lang}
          sizes={sizes}
          className="absolute inset-0"
          imgClassName="transition-transform duration-[1400ms] ease-(--ease-lux) group-hover:scale-105"
        />
        <span className="eyebrow absolute top-4 left-4 bg-ivory/90 px-3 py-1.5 text-[0.6rem] text-ink">
          {room.royal ? "Royal" : room.category === "suite" ? ui.suites[lang] : ui.rooms[lang]}
        </span>
        <PriceBadge room={room} lang={lang} />
      </Link>
      <div className="flex flex-1 flex-col pt-6">
        <h3 className="text-[1.7rem] leading-tight">
          <Link href={url} className="transition-colors hover:text-bronze-dark">
            {room.name[lang]}
          </Link>
        </h3>
        <RoomMeta room={room} lang={lang} className="mt-3" />
        <p className="mt-4 text-[0.95rem] leading-relaxed text-ink/75">{room.short[lang]}</p>
        <div className="mt-auto flex items-center gap-6 pt-6">
          <Link href={url} className="link-line text-ink">
            {ui.details[lang]}
          </Link>
          <Link href={url + "#rezervacija"} className="link-line text-bronze-dark">
            {ui.checkAvailability[lang]}
          </Link>
        </div>
      </div>
    </article>
  );
}

/** "od 40 € po noći" on the photo, or "Cena na upit". */
export function PriceBadge({ room, lang }: { room: Room; lang: Locale }) {
  const p = fromPrice(room);
  return (
    <span className="absolute right-4 bottom-4 bg-forest/90 px-4 py-2 text-ivory backdrop-blur-sm">
      {p === null ? (
        <span className="text-xs tracking-[0.12em] uppercase">{ui.onRequest[lang]}</span>
      ) : (
        <>
          <span className="text-[0.7rem] tracking-[0.12em] text-ivory/70 uppercase">{ui.from[lang]} </span>
          <span className="font-display text-2xl"><Money eur={p} lang={lang} /></span>
          <span className="text-[0.7rem] text-ivory/70"> / {ui.perNight[lang]}</span>
        </>
      )}
    </span>
  );
}

/** Full rate table for the room detail page. */
export function RateTable({ room, lang }: { room: Room; lang: Locale }) {
  if (!room.prices.length) return <p className="text-ink/75">{ui.onRequest[lang]}</p>;
  const anyNoBreakfast = room.prices.some((p) => p.noBreakfast);
  return (
    <div>
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-stone text-[0.68rem] tracking-[0.14em] text-muted uppercase">
            <th className="py-2 font-normal" />
            <th className="py-2 text-right font-normal">{ui.withBreakfast[lang]}</th>
            {anyNoBreakfast && <th className="py-2 text-right font-normal">{ui.withoutBreakfast[lang]}</th>}
          </tr>
        </thead>
        <tbody>
          {room.prices.map((p) => (
            <tr key={p.guests} className="border-b border-stone/70">
              <td className="py-3">{persons(p.guests, lang)}</td>
              <td className="py-3 text-right font-display text-xl"><Money eur={p.breakfast} lang={lang} /></td>
              {anyNoBreakfast && <td className="py-3 text-right font-display text-xl text-ink/70">{p.noBreakfast ? <Money eur={p.noBreakfast} lang={lang} /> : "–"}</td>}
            </tr>
          ))}
        </tbody>
      </table>
      <RatesNote lang={lang} className="mt-3 text-xs text-muted" />
    </div>
  );
}
