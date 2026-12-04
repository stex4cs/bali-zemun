"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { PHOTO_QUALITY, type Photo } from "@/lib/images";
import { ui } from "@/content/copy";
import { IconChevronLeft, IconChevronRight, IconClose, IconExpand } from "./Icons";

export type InteriorCard = { id: string; kind: "suite" | "room"; name: string; photos: Photo[] };

/** One card per room/suite; clicking opens a lightbox with all photos of that interior. */
export function InteriorGrid({ items, lang }: { items: InteriorCard[]; lang: Locale }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<{ item: number; photo: number } | null>(null);

  const show = (item: number) => {
    setOpen({ item, photo: 0 });
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const step = useCallback(
    (d: number) =>
      setOpen((o) => {
        if (!o) return o;
        const n = items[o.item].photos.length;
        return { ...o, photo: (o.photo + d + n) % n };
      }),
    [items],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  const current = open ? items[open.item] : null;
  const photo = current && open ? current.photos[open.photo] : null;

  return (
    <>
      <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it, i) => (
          <button key={it.id} type="button" onClick={() => show(i)} className="group text-left" data-reveal>
            <span className="relative block aspect-[4/3] overflow-hidden bg-stone">
              <Image
                src={it.photos[0].src}
                alt={it.photos[0].alt[lang]}
                fill
                quality={PHOTO_QUALITY}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-[1400ms] ease-(--ease-lux) group-hover:scale-105"
              />
              <span className="eyebrow absolute top-4 left-4 bg-ivory/90 px-3 py-1.5 text-[0.6rem] text-ink">
                {it.kind === "suite" ? ui.suites[lang] : ui.rooms[lang]}
              </span>
              <span className="absolute right-4 bottom-4 flex items-center gap-2 bg-black/55 px-3 py-1.5 text-xs text-white backdrop-blur-sm">
                <IconExpand width={14} height={14} /> {it.photos.length} {ui.photos[lang]}
              </span>
            </span>
            <span className="mt-5 block font-display text-[1.6rem] leading-tight transition-colors group-hover:text-bronze-dark">
              {it.name}
            </span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === dialogRef.current && close()}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-black/95 p-0 text-white backdrop:bg-black/80"
        aria-label={current?.name}
      >
        {current && photo && open && (
          <div className="relative flex h-full w-full flex-col items-center justify-center" onClick={(e) => e.target === e.currentTarget && close()}>
            <p className="absolute top-6 left-1/2 -translate-x-1/2 text-center font-display text-2xl">{current.name}</p>
            <div className="relative h-[72vh] w-[92vw] md:w-[80vw]">
              <Image src={photo.src} alt={photo.alt[lang]} fill quality={PHOTO_QUALITY} sizes="90vw" className="object-contain" />
            </div>
            <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-sm text-white/70">
              {open.photo + 1} / {current.photos.length}
            </p>
            <button type="button" onClick={close} aria-label={ui.close[lang]} className="absolute top-5 right-5 p-3 hover:text-bronze">
              <IconClose width={26} height={26} />
            </button>
            {current.photos.length > 1 && (
              <>
                <button type="button" onClick={() => step(-1)} aria-label={ui.previous[lang]} className="absolute top-1/2 left-2 -translate-y-1/2 p-3 hover:text-bronze md:left-6">
                  <IconChevronLeft width={34} height={34} />
                </button>
                <button type="button" onClick={() => step(1)} aria-label={ui.next[lang]} className="absolute top-1/2 right-2 -translate-y-1/2 p-3 hover:text-bronze md:right-6">
                  <IconChevronRight width={34} height={34} />
                </button>
              </>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
