import { notFound } from "next/navigation";
import { Gallery } from "@/components/Lightbox";
import { RoomCard } from "@/components/RoomCard";
import { RoomsFilter } from "@/components/RoomsFilter";
import { CtaBand, Intro, PageHero, SectionHeading } from "@/components/Sections";
import { pages } from "@/content/copy";
import { folderPhotos } from "@/content/room-photos";
import { getRoom, rooms } from "@/content/rooms";
import { hasLocale } from "@/lib/i18n";
import { photos } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, jsonLd } from "@/lib/schema";

const copy = pages.rooms;
const hero = getRoom("caesar-palace")!.photos[0];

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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema(lang, "rooms")) }} />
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

      <section className="bg-sand py-24 md:py-28">
        <div className="container-x">
          <div className="mb-12">
            <SectionHeading title={copy.bathroomsTitle[lang]} />
          </div>
          <Gallery lang={lang} layout="strip" items={folderPhotos(["11"], copy.bathroomsTitle).map((photo) => ({ photo }))} />
        </div>
      </section>

      <CtaBand lang={lang} photo={photos.hall} />
    </>
  );
}
