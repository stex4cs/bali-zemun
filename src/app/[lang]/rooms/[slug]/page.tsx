import Link from "next/link";
import { notFound } from "next/navigation";
import { BookingForm } from "@/components/BookingForm";
import { Carousel } from "@/components/Carousel";
import { IconCheck } from "@/components/Icons";
import { Gallery } from "@/components/Lightbox";
import { RateTable, RoomCard, RoomMeta } from "@/components/RoomCard";
import { IconWhatsApp } from "@/components/Icons";
import { PageHero } from "@/components/Sections";
import { pages, ui } from "@/content/copy";
import { fromPrice, getRoom, rooms } from "@/content/rooms";
import { hasLocale, locales } from "@/lib/i18n";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, jsonLd, roomSchema } from "@/lib/schema";
import { site } from "@/lib/site";
import { enquiryLink } from "@/content/enquiry";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => rooms.map((room) => ({ lang, slug: room.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/rooms/[slug]">) {
  const { lang, slug } = await params;
  const room = getRoom(slug);
  if (!hasLocale(lang) || !room) return {};
  return pageMetadata({
    lang,
    route: "rooms",
    sub: room.slug,
    title: room.name[lang],
    description: `${room.short[lang]} ${fromPrice(room) !== null ? `${ui.from[lang]} ${fromPrice(room)} € ${ui.perNight[lang]}.` : ""}`,
    photo: room.photos[0],
  });
}

export default async function RoomPage({ params }: PageProps<"/[lang]/rooms/[slug]">) {
  const { lang, slug } = await params;
  const room = getRoom(slug);
  if (!hasLocale(lang) || !room) notFound();

  const others = rooms.filter((r) => r.slug !== room.slug);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(roomSchema(room, lang), breadcrumbSchema(lang, "rooms", { slug: room.slug, name: room.name[lang] })),
        }}
      />
      <PageHero
        lang={lang}
        photo={room.photos[0]}
        kicker={room.category === "suite" ? ui.suites[lang] : ui.rooms[lang]}
        title={room.name[lang]}
      />

      <section className="container-x grid gap-16 py-20 md:grid-cols-12 md:gap-10 md:py-28">
        <div className="md:col-span-7">
          <nav aria-label="Breadcrumb" className="eyebrow mb-10 text-muted">
            <Link href={href(lang, "rooms")} className="hover:text-ink">
              {pages.rooms.title[lang]}
            </Link>
            <span className="mx-3">/</span>
            <span className="text-ink">{room.name[lang]}</span>
          </nav>
          <RoomMeta room={room} lang={lang} className="text-sm" />
          <p className="mt-10 font-display text-2xl leading-snug md:text-3xl" data-reveal>
            {room.short[lang]}
          </p>
          <p className="mt-6 text-[1.05rem] leading-relaxed text-ink/75" data-reveal>
            {room.description[lang]}
          </p>

          <h2 className="eyebrow mt-14 mb-6 text-bronze-dark">{ui.roomFeatures[lang]}</h2>
          <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {room.highlights[lang].map((h) => (
              <li key={h} className="flex items-center gap-3 border-b border-stone pb-4">
                <IconCheck width={18} height={18} className="text-bronze" /> {h}
              </li>
            ))}
          </ul>

          <div className="mt-14">
            <Gallery lang={lang} layout="grid" items={room.photos.map((photo) => ({ photo }))} />
          </div>
        </div>

        <aside id="rezervacija" className="scroll-mt-28 md:col-span-4 md:col-start-9">
          <div className="sticky top-28 bg-sand p-8 md:p-10">
            <p className="eyebrow text-bronze-dark">{site.shortName}</p>
            <h2 className="mt-3 text-3xl">{ui.ratesTitle[lang]}</h2>
            <div className="mt-6">
              <RateTable room={room} lang={lang} />
            </div>
            <h3 className="mt-10 text-2xl">{ui.checkAvailability[lang]}</h3>
            <div className="mt-6">
              <BookingForm lang={lang} variant="stacked" room={room.name[lang]} />
            </div>
            <a
              href={enquiryLink(lang, "room", room.name[lang])}
              target="_blank"
              rel="noopener"
              className="mt-6 flex items-center gap-2 text-sm text-ink hover:text-bronze-dark"
            >
              <IconWhatsApp width={18} height={18} /> {ui.messageUs[lang]}
            </a>
          </div>
        </aside>
      </section>

      <section className="bg-sand py-24 md:py-28">
        <div className="container-x">
          <Carousel lang={lang} header={<h2 className="text-4xl md:text-5xl">{ui.otherRooms[lang]}</h2>}>
            {others.map((r) => (
              <RoomCard key={r.slug} room={r} lang={lang} />
            ))}
          </Carousel>
        </div>
      </section>
    </>
  );
}
