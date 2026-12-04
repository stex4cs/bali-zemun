import { notFound } from "next/navigation";
import { Gallery, type GalleryItem } from "@/components/Lightbox";
import { CtaBand, PageHero } from "@/components/Sections";
import { nav, pages, ui } from "@/content/copy";
import { rooms } from "@/content/rooms";
import { folderPhotos } from "@/content/room-photos";
import { hasLocale } from "@/lib/i18n";
import { l } from "@/lib/i18n";
import { photos as ph } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, jsonLd } from "@/lib/schema";

const copy = pages.gallery;

function dedupe<T extends { src: string }>(list: T[]): T[] {
  const seen = new Set<string>();
  return list.filter((p) => (seen.has(p.src) ? false : (seen.add(p.src), true)));
}

// Order follows the guest's journey: arrival, restaurant, rooms, spa.
const order = ["hotel", "dining", "rooms", "wellness"] as const;

const items: GalleryItem[] = [
  ...[ph.lobby, ph.reception, ph.lobby2, ph.lobby3, ph.lobby4, ph.lobby5, ph.lobby6, ph.ship, ph.ship2, ph.hall, ph.hall2, ph.hall3, ph.hall4, ph.hall5, ph.hall6, ph.hall7, ph.facade].map(
    (photo) => ({ photo, category: "hotel" }),
  ),
  ...[ph.restaurant, ph.restaurant2, ph.restaurant3, ph.fireplace, ph.table, ph.table2, ph.bar].map((photo) => ({ photo, category: "dining" })),
  ...dedupe([...rooms.flatMap((r) => r.photos), ...folderPhotos(["11"], l("Kupatilo", "Bathroom", "Badezimmer", "Ванная комната"))]).map(
    (photo) => ({ photo, category: "rooms" }),
  ),
  ...[ph.pool, ph.pool2, ph.poolWaterfall, ph.pool3, ph.poolLoungers, ph.poolPalm, ph.poolLounge, ph.spaEntrance, ph.ring, ph.ringAbove, ph.punchBag, ph.ring2].map(
    (photo) => ({ photo, category: "wellness" }),
  ),
];

// "All" view: categories interleaved in journey order so the page feels varied from the start.
const mixed: GalleryItem[] = [];
const byCat = order.map((c) => items.filter((i) => i.category === c));
for (let i = 0; byCat.some((list) => i < list.length); i++) {
  for (const list of byCat) if (list[i]) mixed.push(list[i]);
}

export async function generateMetadata({ params }: PageProps<"/[lang]/gallery">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return pageMetadata({ lang, route: "gallery", title: copy.title[lang], description: copy.metaDescription[lang], photo: ph.pool2 });
}

export default async function GalleryPage({ params }: PageProps<"/[lang]/gallery">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const label = (key: string) => nav.find((n) => n.key === key)!.label[lang];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema(lang, "gallery")) }} />
      <PageHero lang={lang} photo={ph.pool2} kicker={copy.kicker[lang]} title={copy.title[lang]} />
      <section className="container-x py-20 md:py-28">
        <p className="mb-14 max-w-2xl text-[1.05rem] leading-relaxed text-ink/75">{copy.intro[lang]}</p>
        <Gallery
          lang={lang}
          items={mixed}
          filters={[
            { id: "hotel", label: ui.hotel[lang] },
            { id: "dining", label: label("dining") },
            { id: "rooms", label: label("rooms") },
            { id: "wellness", label: label("wellness") },
          ]}
        />
      </section>
      <CtaBand lang={lang} photo={ph.facade} />
    </>
  );
}
