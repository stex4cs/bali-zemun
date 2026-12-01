"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/content/copy";
import { IconChevronLeft, IconChevronRight } from "./Icons";

/**
 * Horizontal scroll-snap carousel. Children should be the slides; each gets the
 * width given by `slideClass`.
 */
export function Carousel({
  children,
  lang,
  slideClass = "w-[82%] sm:w-[46%] lg:w-[31.5%]",
  dark = false,
  header,
}: {
  children: ReactNode[];
  lang: Locale;
  slideClass?: string;
  dark?: boolean;
  header?: ReactNode;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    update();
    const el = track.current;
    if (!el) return;
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update, children]);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const slide = el.firstElementChild as HTMLElement | null;
    const step = slide ? slide.getBoundingClientRect().width + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const btn = `flex h-12 w-12 items-center justify-center rounded-full border transition-colors disabled:opacity-30 disabled:pointer-events-none ${
    dark ? "border-ivory/30 hover:bg-ivory hover:text-ink" : "border-ink/20 hover:bg-ink hover:text-ivory"
  }`;

  return (
    <div>
      <div className="mb-10 flex items-end justify-between gap-6">
        <div className="min-w-0 flex-1">{header}</div>
        <div className="hidden shrink-0 gap-3 md:flex">
          <button type="button" className={btn} onClick={() => go(-1)} disabled={!canPrev} aria-label={ui.previous[lang]}>
            <IconChevronLeft />
          </button>
          <button type="button" className={btn} onClick={() => go(1)} disabled={!canNext} aria-label={ui.next[lang]}>
            <IconChevronRight />
          </button>
        </div>
      </div>
      <div
        ref={track}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-5 px-5 md:mx-0 md:scroll-px-0 md:px-0"
      >
        {children.map((child, i) => (
          <div key={i} className={`shrink-0 snap-start ${slideClass}`}>
            {child}
          </div>
        ))}
      </div>
    </div>
  );
}
