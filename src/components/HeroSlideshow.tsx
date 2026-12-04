"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { PHOTO_QUALITY, isRemote, type Photo } from "@/lib/images";

/** Full-bleed cross-fading slideshow with a slow Ken Burns zoom. */
export function HeroSlideshow({ photos, lang, interval = 6500 }: { photos: Photo[]; lang: Locale; interval?: number }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (photos.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setIndex((i) => (i + 1) % photos.length), interval);
    return () => window.clearInterval(t);
  }, [photos.length, interval]);

  return (
    <div className="absolute inset-0 overflow-hidden bg-forest">
      {photos.map((photo, i) => (
        <div
          key={photo.src}
          className={`absolute inset-0 transition-opacity duration-[1800ms] ease-(--ease-lux) ${i === index ? "opacity-100" : "opacity-0"}`}
          aria-hidden={i !== index}
        >
          <Image
            src={photo.src}
            alt={photo.alt[lang]}
            fill
            sizes="100vw"
            priority={i === 0}
            unoptimized={isRemote(photo)}
        quality={PHOTO_QUALITY}
            className={`object-cover ${i === index ? "kenburns" : ""}`}
          />
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/15 to-black/55" />
      {photos.length > 1 && (
        <div className="absolute right-5 bottom-10 z-10 flex flex-col gap-2 md:right-10 md:bottom-36">
          {photos.map((p, i) => (
            <button
              key={p.src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`${i + 1} / ${photos.length}`}
              aria-current={i === index}
              className="group flex h-6 w-6 items-center justify-center"
            >
              <span className={`block h-1.5 w-1.5 rounded-full transition-all duration-500 ${i === index ? "scale-150 bg-white" : "bg-white/50 group-hover:bg-white/80"}`} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
