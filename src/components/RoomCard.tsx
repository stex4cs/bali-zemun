import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/routes";
import type { Room } from "@/content/rooms";
import { ui } from "@/content/copy";
import { Photo } from "./Photo";
import { IconArea, IconBed, IconGuests } from "./Icons";

export function RoomMeta({ room, lang, className = "" }: { room: Room; lang: Locale; className?: string }) {
  return (
    <ul className={`flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.8rem] text-muted ${className}`}>
      <li className="flex items-center gap-2">
        <IconArea width={16} height={16} /> {room.size} m²
      </li>
      <li className="flex items-center gap-2">
        <IconGuests width={16} height={16} /> {ui.upTo[lang]} {room.guests} {ui.guestsCount[lang]}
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
          {room.category === "suite" ? ui.suites[lang] : ui.rooms[lang]}
        </span>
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
