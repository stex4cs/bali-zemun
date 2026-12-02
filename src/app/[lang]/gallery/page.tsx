import { notFound } from "next/navigation";
import { Gallery, type GalleryItem } from "@/components/Lightbox";
import { CtaBand, PageHero } from "@/components/Sections";
import { nav, pages, ui } from "@/content/copy";
import { rooms } from "@/content/rooms";
import { hasLocale } from "@/lib/i18n";
import { photos as ph, roomPhotos as rp } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";

const copy = pages.gallery;

const items: GalleryItem[] = [
  ...[ph.cave, ph.pool, ph.cave2, ph.poolWaterfall, ph.caveJacuzzi, ph.poolLoungers, ph.caveWater, ph.poolPalm, ph.caveWater2, ph.poolLounge, ph.caveLounge, ph.spaEntrance, ph.ring, ph.ringAbove, ph.punchBag, ph.ring2].map(
    (photo) => ({ photo, category: "wellness" }),
  ),
  ...[
    ...rooms.flatMap((r) => r.photos.slice(0, 2)),
    ...[rp.red, rp.blue, rp.burgundy, rp.green, rp.olive, rp.grey, rp.painted, rp.lilac, rp.single, rp.blackWhite, rp.blackGold, rp.goldWhite, rp.studio, rp.silver, rp.bathroom, rp.bathroomMosaic],
  ].map((photo) => ({ photo, category: "rooms" })),
  ...[ph.restaurant, ph.restaurant2, ph.restaurant3, ph.fireplace, ph.table, ph.table2, ph.bar].map((photo) => ({ photo, category: "dining" })),
  ...[ph.facade, ph.lobby, ph.lobby2, ph.reception, ph.hall, ph.hall2].map((photo) => ({ photo, category: "hotel" })),
];

// Interleave categories so the "All" view feels varied.
const mixed: GalleryItem[] = [];
const byCat = ["wellness", "rooms", "dining", "hotel"].map((c) => items.filter((i) => i.category === c));
for (let i = 0; byCat.some((list) => i < list.length); i++) {
  for (const list of byCat) if (list[i]) mixed.push(list[i]);
}

export async function generateMetadata({ params }: PageProps<"/[lang]/gallery">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return pageMetadata({ lang, route: "gallery", title: copy.title[lang], description: copy.metaDescription[lang], photo: ph.cave2 });
}

export default async function GalleryPage({ params }: PageProps<"/[lang]/gallery">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const label = (key: string) => nav.find((n) => n.key === key)!.label[lang];

  return (
    <>
      <PageHero lang={lang} photo={ph.cave2} kicker={copy.kicker[lang]} title={copy.title[lang]} />
      <section className="container-x py-20 md:py-28">
        <p className="mb-14 max-w-2xl text-[1.05rem] leading-relaxed text-ink/75">{copy.intro[lang]}</p>
        <Gallery
          lang={lang}
          items={mixed}
          filters={[
            { id: "rooms", label: ui.rooms[lang] },
            { id: "wellness", label: label("wellness") },
            { id: "dining", label: label("dining") },
            { id: "hotel", label: ui.hotel[lang] },
          ]}
        />
      </section>
      <CtaBand lang={lang} photo={ph.facade} />
    </>
  );
}
