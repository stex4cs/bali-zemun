import { notFound } from "next/navigation";
import { Gallery, type GalleryItem } from "@/components/Lightbox";
import { CtaBand, PageHero } from "@/components/Sections";
import { nav, pages, ui } from "@/content/copy";
import { rooms } from "@/content/rooms";
import { hasLocale } from "@/lib/i18n";
import { photos as ph } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";

const copy = pages.gallery;

const items: GalleryItem[] = [
  ...[ph.sauna, ph.robe, ph.relax, ph.saunaDetail, ph.facial, ph.serum].map((photo) => ({ photo, category: "wellness" })),
  ...rooms.flatMap((r) => r.photos.slice(0, 2)).map((photo) => ({ photo, category: "rooms" })),
  ...[ph.courtyard, ph.restaurant, ph.dinnerCouple, ph.plated, ph.dessert, ph.barEvening, ph.terraceLunch, ph.tea, ph.lounge].map(
    (photo) => ({ photo, category: "dining" }),
  ),
  ...[ph.gala, ph.wedding, ph.bride, ph.party, ph.conference, ph.boardroom].map((photo) => ({ photo, category: "events" })),
];

// Interleave categories so the "All" view feels varied.
const mixed: GalleryItem[] = [];
const byCat = ["wellness", "rooms", "dining", "events"].map((c) => items.filter((i) => i.category === c));
for (let i = 0; byCat.some((list) => i < list.length); i++) {
  for (const list of byCat) if (list[i]) mixed.push(list[i]);
}

export async function generateMetadata({ params }: PageProps<"/[lang]/gallery">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return pageMetadata({ lang, route: "gallery", title: copy.title[lang], description: copy.metaDescription[lang], photo: ph.relax });
}

export default async function GalleryPage({ params }: PageProps<"/[lang]/gallery">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const label = (key: string) => nav.find((n) => n.key === key)!.label[lang];

  return (
    <>
      <PageHero lang={lang} photo={ph.relax} kicker={copy.kicker[lang]} title={copy.title[lang]} />
      <section className="container-x py-20 md:py-28">
        <p className="mb-14 max-w-2xl text-[1.05rem] leading-relaxed text-ink/75">{copy.intro[lang]}</p>
        <Gallery
          lang={lang}
          items={mixed}
          filters={[
            { id: "rooms", label: ui.rooms[lang] },
            { id: "wellness", label: label("wellness") },
            { id: "dining", label: label("dining") },
            { id: "events", label: label("events") },
          ]}
        />
      </section>
      <CtaBand lang={lang} photo={ph.view} />
    </>
  );
}
