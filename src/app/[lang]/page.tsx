import Link from "next/link";
import { notFound } from "next/navigation";
import { BookingForm } from "@/components/BookingForm";
import { Carousel } from "@/components/Carousel";
import { HeroSlideshow } from "@/components/HeroSlideshow";
import { Gallery } from "@/components/Lightbox";
import { Photo } from "@/components/Photo";
import { PriceBadge, RoomCard } from "@/components/RoomCard";
import { RoomsFilter } from "@/components/RoomsFilter";
import { CtaBand, Distances, Faq, MapEmbed, SectionHeading, SplitFeature } from "@/components/Sections";
import { faqSchema, hotelSchema, jsonLd, roomSchema, websiteSchema } from "@/lib/schema";
import { home, meta, pages, ui } from "@/content/copy";
import { offers } from "@/content/offers";
import { getRoom, rooms } from "@/content/rooms";
import { hasLocale } from "@/lib/i18n";
import { photos } from "@/lib/images";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { l } from "@/lib/i18n";
import { enquiryLink } from "@/content/enquiry";
import { IconWhatsApp } from "@/components/Icons";
import type { Photo as PhotoT } from "@/lib/images";
import { photo } from "@/content/room-photos";

const massage = pages.wellness;

/** Royal cards: Kleopatra shows the suite, Caesar Palace its private grotto pool. */
const royalCover: Record<string, PhotoT> = {
  "caesar-palace": photo(
    "15",
    "191",
    l(
      "Privatni bazen u ambijentu pećine, Royal apartman Caesar Palace",
      "Private grotto pool, Caesar Palace Royal Suite",
      "Privater Grottenpool, Royal-Suite Caesar Palace",
      "Собственный бассейн-грот, королевский люкс Caesar Palace",
    ),
  ),
};

export async function generateMetadata({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return pageMetadata({
    lang,
    route: "home",
    description: meta.homeDescription[lang],
    photo: photos.pool,
  });
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();


  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(websiteSchema(lang), hotelSchema(lang), ...rooms.map((r) => roomSchema(r, lang)), faqSchema(lang)),
        }}
      />

      {/* Hero — the guest's arrival */}
      <section className="relative flex h-svh min-h-[620px] flex-col text-white">
        <HeroSlideshow
          lang={lang}
          photos={[photos.lobby, photos.restaurant, getRoom("caesar-palace")!.photos[0], photos.pool]}
        />
        <div className="container-x relative z-10 flex flex-1 flex-col items-center justify-center pt-24 pb-20 text-center md:pb-44">
          <p className="eyebrow fade-up text-white/85">{home.heroKicker[lang]}</p>
          <h1 className="fade-up mt-6 max-w-5xl text-[3.1rem] leading-[1.04] [animation-delay:150ms] sm:text-7xl md:text-8xl lg:text-[7rem]">
            {home.heroTitle[lang]}
          </h1>
          <p className="fade-up mt-5 font-display text-xl text-white/90 italic [animation-delay:250ms] sm:text-2xl md:text-3xl">
            {home.heroSub[lang]}
          </p>
          <Link href="#dobrodosli" className="fade-up mt-10 eyebrow flex flex-col items-center gap-3 text-white/80 [animation-delay:400ms] hover:text-white">
            {ui.discoverMore[lang]}
            <span className="block h-10 w-px animate-pulse bg-white/70" aria-hidden />
          </Link>
        </div>
        <div className="container-x absolute inset-x-0 bottom-8 z-20 hidden md:block">
          <div className="fade-up mx-auto max-w-5xl [animation-delay:500ms]">
            <BookingForm lang={lang} />
          </div>
        </div>
      </section>

      {/* Intro */}
      <section id="dobrodosli" className="container-x scroll-mt-20 py-24 md:py-36">
        <div className="mx-auto max-w-4xl text-center" data-reveal>
          <p className="eyebrow text-bronze-dark">{home.introTitle[lang]}</p>
          <p className="mt-8 font-display text-[1.4rem] leading-snug text-ink/90 sm:text-[1.7rem] md:text-[1.95rem]">{home.introText[lang]}</p>
        </div>
        <dl className="mx-auto mt-20 grid max-w-5xl grid-cols-2 gap-y-10 border-t border-stone pt-12 md:grid-cols-4" data-reveal>
          {home.stats.map((s) => (
            <div key={s.label.en} className="text-center">
              <dt className="sr-only">{s.label[lang]}</dt>
              <dd>
                <span className="block font-display text-5xl text-bronze-dark md:text-6xl">{s.value}</span>
                <span className="eyebrow mt-3 block text-muted">{s.label[lang]}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 1. Reception & lobby */}
      <SplitFeature
        lang={lang}
        photo={photos.lobby2}
        photo2={photos.reception}
        kicker={home.welcomeKicker[lang]}
        title={home.welcomeTitle[lang]}
        text={home.welcomeText[lang]}
      />
      <section className="container-x pb-24 md:pb-32">
        <Gallery
          lang={lang}
          layout="strip"
          items={[photos.lobby4, photos.ship, photos.lobby5, photos.hall, photos.hall2].map((photo) => ({ photo }))}
        />
      </section>

      {/* 2. Restaurant */}
      <SplitFeature
        dark
        reverse
        lang={lang}
        photo={photos.restaurant2}
        photo2={photos.bar}
        kicker={pages.dining.title[lang]}
        title={home.diningTitle[lang]}
        text={home.diningText[lang]}
        cta={{ href: href(lang, "dining"), label: ui.discoverMore[lang] }}
      />

      {/* 3. Rooms */}
      <section className="container-x py-24 md:py-32">
        <RoomsFilter
          lang={lang}
          header={<SectionHeading kicker={pages.rooms.kicker[lang]} title={home.roomsTitle[lang]} text={home.roomsText[lang]} />}
          items={rooms.map((room) => ({
            key: room.slug,
            category: room.category,
            node: <RoomCard room={room} lang={lang} />,
          }))}
        />
        <div className="mt-14 text-center">
          <Link href={href(lang, "rooms")} className="btn btn-outline">
            {ui.viewAllRooms[lang]}
          </Link>
        </div>
      </section>

      {/* Royal collection */}
      <section className="bg-forest py-24 text-ivory md:py-32">
        <div className="container-x">
          <SectionHeading light align="center" kicker={home.royalKicker[lang]} title={home.royalTitle[lang]} text={home.royalText[lang]} />
          <div className="mt-16 grid gap-10 md:grid-cols-2">
            {rooms
              .filter((r) => r.royal)
              .map((r) => (
                <Link key={r.slug} href={href(lang, "rooms", r.slug)} className="group block" data-reveal>
                  <span className="relative block aspect-[4/3] overflow-hidden">
                    <Photo
                      photo={royalCover[r.slug] ?? r.photos[0]}
                      lang={lang}
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="absolute inset-0"
                      imgClassName="transition-transform duration-[1400ms] ease-(--ease-lux) group-hover:scale-105"
                    />
                    <span className="eyebrow absolute top-4 left-4 bg-bronze px-3 py-1.5 text-[0.6rem] text-white">Royal</span>
                    <PriceBadge room={r} lang={lang} />
                  </span>
                  <span className="mt-6 block font-display text-3xl transition-colors group-hover:text-bronze md:text-4xl">{r.name[lang]}</span>
                  <span className="mt-3 block max-w-xl leading-relaxed text-ivory/70">{r.short[lang]}</span>
                  <span className="link-line mt-6 text-ivory">{ui.details[lang]}</span>
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* 4. Wellness & spa */}
      <SplitFeature
        lang={lang}
        photo={photos.pool}
        photo2={photos.poolPalm}
        kicker={pages.wellness.title[lang]}
        title={home.wellnessTitle[lang]}
        text={home.wellnessText[lang]}
        cta={{ href: href(lang, "wellness"), label: ui.discoverMore[lang] }}
      >
        <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3 text-sm text-ink/75">
          {pages.wellness.features.map((f) => (
            <li key={f.title.en} className="flex items-center gap-3">
              <span className="h-px w-5 shrink-0 bg-bronze" aria-hidden />
              {f.title[lang]}
            </li>
          ))}
        </ul>
      </SplitFeature>

      {/* 4b. Massages & treatments */}
      <section className="overflow-hidden bg-sand py-24 md:py-32">
        <div className="container-x">
          <div className="grid gap-10 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-5">
              <SectionHeading kicker={massage.massageKicker[lang]} title={massage.massageTitle[lang]} />
            </div>
            <div className="md:col-span-6 md:col-start-7" data-reveal>
              <p className="text-[1.05rem] leading-relaxed text-ink/75">{massage.massageText[lang]}</p>
              <ul className="mt-8 grid grid-cols-2 gap-x-5 gap-y-3 text-[0.9rem] leading-snug text-ink/80 sm:text-[0.95rem]">
                {massage.massageList[lang].map((m) => (
                  <li key={m} className="flex items-baseline gap-3">
                    <span className="h-px w-4 shrink-0 translate-y-[-0.3em] bg-bronze" aria-hidden />
                    {m}
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
                <a href={enquiryLink(lang, "massage")} target="_blank" rel="noopener" className="btn btn-primary">
                  <IconWhatsApp width={18} height={18} /> {ui.bookTreatment[lang]}
                </a>
                <Link href={`${href(lang, "wellness")}#masaze`} className="link-line text-ink">
                  {ui.discoverMore[lang]}
                </Link>
              </div>
            </div>
          </div>
          <div className="mt-16 md:mt-20" data-reveal>
            <Gallery
              lang={lang}
              layout="portrait"
              items={[
                photos.massageCouple,
                photos.facial,
                photos.massageOil,
                photos.pressotherapy,
                photos.goldMask,
                photos.maderotherapy,
                photos.massageCouple2,
                photos.treatmentRoom,
              ].map((photo) => ({ photo }))}
            />
          </div>
        </div>
      </section>

      {/* Offers */}
      <section className="bg-sand py-24 md:py-32">
        <div className="container-x">
          <Carousel
            lang={lang}
            header={<SectionHeading kicker={pages.offers.kicker[lang]} title={home.offersTitle[lang]} text={home.offersText[lang]} />}
          >
            {offers.map((o) => (
              <article key={o.id} className="group flex h-full flex-col bg-ivory">
                <Photo
                  photo={o.photo}
                  lang={lang}
                  sizes="(min-width: 1024px) 32vw, (min-width: 640px) 46vw, 82vw"
                  className="aspect-[4/3]"
                  imgClassName="transition-transform duration-[1400ms] ease-(--ease-lux) group-hover:scale-105"
                />
                <div className="flex flex-1 flex-col p-7 md:p-8">
                  <h3 className="text-3xl">{o.title[lang]}</h3>
                  <p className="mt-4 leading-relaxed text-ink/75">{o.text[lang]}</p>
                  <Link href={`${href(lang, "offers")}#${o.id}`} className="link-line mt-auto self-start pt-8 text-bronze-dark">
                    {ui.discoverMore[lang]}
                  </Link>
                </div>
              </article>
            ))}
          </Carousel>
        </div>
      </section>

      {/* Events */}
      <section className="relative flex min-h-[80svh] items-end overflow-hidden text-white">
        <Photo photo={photos.restaurant3} lang={lang} className="absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
        <div className="container-x relative grid gap-8 pt-40 pb-16 md:grid-cols-2 md:items-end md:pb-24" data-reveal>
          <div>
            <p className="eyebrow text-bronze">{pages.events.title[lang]}</p>
            <h2 className="mt-4 text-4xl sm:text-5xl md:text-6xl">{home.eventsTitle[lang]}</h2>
          </div>
          <div className="md:pl-10">
            <p className="leading-relaxed text-white/80">{home.eventsText[lang]}</p>
            <Link href={href(lang, "events")} className="link-line mt-8 text-white">
              {ui.discoverMore[lang]}
            </Link>
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="container-x grid gap-14 py-24 md:grid-cols-12 md:gap-10 md:py-32">
        <div className="md:col-span-5">
          <SectionHeading kicker="Beograd · Zemun · Altina" title={home.locationTitle[lang]} text={home.locationText[lang]} />
          <div className="mt-10" data-reveal>
            <p className="eyebrow mb-4 text-muted">{home.distancesTitle[lang]}</p>
            <Distances lang={lang} />
            <a href={site.mapsUrl} target="_blank" rel="noopener" className="link-line mt-8">
              {ui.getDirections[lang]}
            </a>
          </div>
        </div>
        <div className="md:col-span-7 md:pl-8" data-reveal>
          <MapEmbed lang={lang} className="h-[420px] md:h-full md:min-h-[560px]" />
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-sand py-24 md:py-32">
        <div className="container-x">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading kicker={pages.gallery.kicker[lang]} title={home.galleryTitle[lang]} />
            <Link href={href(lang, "gallery")} className="link-line self-start md:self-auto">
              {ui.viewGallery[lang]}
            </Link>
          </div>
          <Gallery
            lang={lang}
            layout="strip"
            items={[
              photos.lobby,
              photos.restaurant,
              getRoom("suite-private-spa")!.photos[0],
              photos.pool2,
              photos.ringAbove,
            ].map((photo) => ({ photo }))}
          />
        </div>
      </section>

      <Faq lang={lang} />

      <CtaBand lang={lang} photo={photos.hall4} />
    </>
  );
}
