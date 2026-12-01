"use client";

import { useState, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/content/copy";
import { Carousel } from "./Carousel";

type Item = { key: string; category: "room" | "suite"; node: ReactNode };
type Filter = "all" | "suite" | "room";

export function RoomsFilter({
  items,
  lang,
  layout = "carousel",
  header,
}: {
  items: Item[];
  lang: Locale;
  layout?: "carousel" | "grid";
  header?: ReactNode;
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = items.filter((i) => filter === "all" || i.category === filter);

  const tabs: { id: Filter; label: string }[] = [
    { id: "all", label: ui.all[lang] },
    { id: "suite", label: ui.suites[lang] },
    { id: "room", label: ui.rooms[lang] },
  ];

  const tabBar = (
    <div role="tablist" aria-label={ui.rooms[lang]} className="flex gap-7 border-b border-stone">
      {tabs.map((t) => (
        <button
          key={t.id}
          role="tab"
          type="button"
          aria-selected={filter === t.id}
          onClick={() => setFilter(t.id)}
          className={`eyebrow -mb-px border-b pb-3 transition-colors ${
            filter === t.id ? "border-ink text-ink" : "border-transparent text-muted hover:text-ink"
          }`}
        >
          {t.label}
        </button>
      ))}
    </div>
  );

  if (layout === "grid") {
    return (
      <div>
        <div className="mb-12">{tabBar}</div>
        <div className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((i) => (
            <div key={i.key}>{i.node}</div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <Carousel
      key={filter}
      lang={lang}
      header={
        <div>
          {header}
          <div className="mt-8 max-w-md">{tabBar}</div>
        </div>
      }
    >
      {visible.map((i) => (
        <div key={i.key} className="h-full">
          {i.node}
        </div>
      ))}
    </Carousel>
  );
}
