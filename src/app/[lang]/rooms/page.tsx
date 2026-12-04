import { notFound } from "next/navigation";
import { InteriorGrid } from "@/components/InteriorGrid";
import { Gallery } from "@/components/Lightbox";
import { RoomCard } from "@/components/RoomCard";
import { RoomsFilter } from "@/components/RoomsFilter";
import { CtaBand, Intro, PageHero, SectionHeading } from "@/components/Sections";
import { pages } from "@/content/copy";
import { getInterior, interiors } from "@/content/interiors";
import { rooms } from "@/content/rooms";
import { hasLocale } from "@/lib/i18n";
import { bathrooms, photos } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";

const copy = pages.rooms;
const hero = getInterior("zlatni-apartman").photos[0];

export async function generateMetadata({ params }: PageProps<"/[lang]/rooms">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return pageMetadata({ lang, route: "rooms", title: copy.title[lang], description: copy.metaDescription[lang], photo: hero });
}

export default async function RoomsPage({ params }: PageProps<"/[lang]/rooms">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <>
      <PageHero lang={lang} photo={hero} kicker={copy.kicker[lang]} title={copy.title[lang]} />
      <Intro kicker={copy.kicker[lang]} text={copy.intro[lang]} />

      <section className="container-x pb-24 md:pb-32">
        <div className="mb-12">
          <SectionHeading title={copy.typesTitle[lang]} />
        </div>
        <RoomsFilter
          lang={lang}
          layout="grid"
          items={rooms.map((room) => ({ key: room.slug, category: room.category, node: <RoomCard room={room} lang={lang} /> }))}
        />
      </section>

      <section className="bg-sand py-24 md:py-32">
        <div className="container-x">
          <div className="mb-14">
            <SectionHeading title={copy.interiorsTitle[lang]} text={copy.interiorsText[lang]} />
          </div>
          <InteriorGrid
            lang={lang}
            items={interiors.map((i) => ({ id: i.id, kind: i.kind, name: i.name[lang], photos: i.photos }))}
          />
        </div>
      </section>

      <section className="container-x py-24 md:py-28">
        <div className="mb-12">
          <SectionHeading title={copy.bathroomsTitle[lang]} />
        </div>
        <Gallery lang={lang} layout="strip" items={[...bathrooms, photos.hall3].map((photo) => ({ photo }))} />
      </section>

      <CtaBand lang={lang} photo={photos.hall} />
    </>
  );
}
