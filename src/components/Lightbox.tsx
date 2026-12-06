"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { PHOTO_QUALITY, isRemote, type Photo } from "@/lib/images";
import { ui } from "@/content/copy";
import { IconChevronLeft, IconChevronRight, IconClose } from "./Icons";

export type GalleryItem = { photo: Photo; category?: string };

/** Photo grid that opens a keyboard-navigable lightbox. */
export function Gallery({
  items,
  lang,
  layout = "masonry",
  filters,
}: {
  items: GalleryItem[];
  lang: Locale;
  layout?: "masonry" | "strip" | "grid" | "portrait";
  filters?: { id: string; label: string }[];
}) {
  const [active, setActive] = useState<string>("all");
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visible = items.filter((i) => active === "all" || i.category === active);

  const show = (i: number) => {
    setOpen(i);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + visible.length) % visible.length)),
    [visible.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  const current = open !== null ? visible[open] : null;

  return (
    <>
      {filters && (
        <div className="no-scrollbar mb-12 flex gap-7 overflow-x-auto border-b border-stone">
          {[{ id: "all", label: ui.all[lang] }, ...filters].map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={active === f.id}
              onClick={() => setActive(f.id)}
              className={`eyebrow -mb-px shrink-0 border-b pb-3 transition-colors ${
                active === f.id ? "border-ink text-ink" : "border-transparent text-muted hover:text-ink"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      )}

      {layout === "portrait" ? (
        // Tall 9:16 photos side by side (4 on desktop, swipeable row on phones);
        // every other photo is set lower for a relaxed rhythm.
        <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-4 md:gap-5 md:overflow-visible md:px-0 md:pb-16">
          {visible.slice(0, 4).map((item, i) => (
            <button
              key={item.photo.src + i}
              type="button"
              onClick={() => show(i)}
              className={`group relative aspect-[9/16] w-[68%] shrink-0 snap-start overflow-hidden bg-stone sm:w-[40%] md:w-auto ${i % 2 ? "md:translate-y-16" : ""}`}
              aria-label={item.photo.alt[lang]}
            >
              <Image
                src={item.photo.src}
                alt={item.photo.alt[lang]}
                fill
                unoptimized={isRemote(item.photo)}
                quality={PHOTO_QUALITY}
                sizes="(min-width: 768px) 25vw, 70vw"
                className="object-cover transition-transform duration-[1200ms] ease-(--ease-lux) group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/15" />
            </button>
          ))}
        </div>
      ) : layout === "grid" ? (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {visible.map((item, i) => (
            <button
              key={item.photo.src + i}
              type="button"
              onClick={() => show(i)}
              className={`group relative overflow-hidden bg-stone ${i === 0 ? "col-span-2 row-span-2 aspect-[3/2] md:aspect-auto" : "aspect-[3/2]"}`}
              aria-label={item.photo.alt[lang]}
            >
              <Image
                src={item.photo.src}
                alt={item.photo.alt[lang]}
                fill
                unoptimized={isRemote(item.photo)}
                quality={PHOTO_QUALITY}
                sizes={i === 0 ? "(min-width: 768px) 45vw, 100vw" : "(min-width: 768px) 22vw, 50vw"}
                className="object-cover transition-transform duration-[1200ms] ease-(--ease-lux) group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/15" />
            </button>
          ))}
        </div>
      ) : layout === "masonry" ? (
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
          {visible.map((item, i) => (
            <button
              key={item.photo.src + i}
              type="button"
              onClick={() => show(i)}
              className="group relative block w-full overflow-hidden break-inside-avoid"
              aria-label={item.photo.alt[lang]}
            >
              <Image
                src={item.photo.src}
                alt={item.photo.alt[lang]}
                width={900}
                unoptimized={isRemote(item.photo)}
        quality={PHOTO_QUALITY}
                height={1100}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="h-auto w-full transition-transform duration-[1200ms] ease-(--ease-lux) group-hover:scale-[1.04]"
              />
              <span className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/15" />
            </button>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 md:h-[min(52vw,660px)] md:grid-cols-4 md:grid-rows-2 md:gap-4">
          {visible.slice(0, 5).map((item, i) => (
            <button
              key={item.photo.src + i}
              type="button"
              onClick={() => show(i)}
              className={`group relative overflow-hidden ${
                i === 0 ? "col-span-2 row-span-2 aspect-square md:aspect-auto" : "aspect-square md:aspect-auto"
              }`}
              aria-label={item.photo.alt[lang]}
            >
              <Image
                src={item.photo.src}
                alt={item.photo.alt[lang]}
                fill
                unoptimized={isRemote(item.photo)}
        quality={PHOTO_QUALITY}
                sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                className="object-cover transition-transform duration-[1200ms] ease-(--ease-lux) group-hover:scale-105"
              />
            </button>
          ))}
        </div>
      )}

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === dialogRef.current && close()}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-black/95 p-0 text-white backdrop:bg-black/80"
        aria-label={current?.photo.alt[lang]}
      >
        {current && (
          <div className="relative flex h-full w-full items-center justify-center" onClick={(e) => e.target === e.currentTarget && close()}>
            <div className="relative h-[78vh] w-[92vw] md:w-[80vw]">
              <Image src={current.photo.src} alt={current.photo.alt[lang]} fill sizes="90vw" unoptimized={isRemote(current.photo)}
        quality={PHOTO_QUALITY} className="object-contain" />
            </div>
            <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center text-sm text-white/75">
              {current.photo.alt[lang]} · {open! + 1} / {visible.length}
            </p>
            <button type="button" onClick={close} aria-label={ui.close[lang]} className="absolute top-5 right-5 p-3 hover:text-bronze">
              <IconClose width={26} height={26} />
            </button>
            <button type="button" onClick={() => step(-1)} aria-label={ui.previous[lang]} className="absolute top-1/2 left-2 -translate-y-1/2 p-3 hover:text-bronze md:left-6">
              <IconChevronLeft width={34} height={34} />
            </button>
            <button type="button" onClick={() => step(1)} aria-label={ui.next[lang]} className="absolute top-1/2 right-2 -translate-y-1/2 p-3 hover:text-bronze md:right-6">
              <IconChevronRight width={34} height={34} />
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}
