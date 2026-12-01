import { notFound } from "next/navigation";
import { RoomCard } from "@/components/RoomCard";
import { RoomsFilter } from "@/components/RoomsFilter";
import { CtaBand, Intro, PageHero } from "@/components/Sections";
import { pages } from "@/content/copy";
import { rooms } from "@/content/rooms";
import { hasLocale } from "@/lib/i18n";
import { photos, roomPhotos } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";

const copy = pages.rooms;

export async function generateMetadata({ params }: PageProps<"/[lang]/rooms">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return pageMetadata({ lang, route: "rooms", title: copy.title[lang], description: copy.metaDescription[lang], photo: roomPhotos.signatureBed });
}

export default async function RoomsPage({ params }: PageProps<"/[lang]/rooms">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <>
      <PageHero lang={lang} photo={roomPhotos.signatureBed} kicker={copy.kicker[lang]} title={copy.title[lang]} />
      <Intro kicker={copy.kicker[lang]} text={copy.intro[lang]} />
      <section className="container-x pb-28 md:pb-36">
        <RoomsFilter
          lang={lang}
          layout="grid"
          items={rooms.map((room) => ({ key: room.slug, category: room.category, node: <RoomCard room={room} lang={lang} /> }))}
        />
      </section>
      <CtaBand lang={lang} photo={photos.view} />
    </>
  );
}
