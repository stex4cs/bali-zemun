import Link from "next/link";
import { notFound } from "next/navigation";
import { Photo } from "@/components/Photo";
import { CtaBand, Intro, PageHero, SplitFeature } from "@/components/Sections";
import { pages, ui } from "@/content/copy";
import { hasLocale } from "@/lib/i18n";
import { photos } from "@/lib/images";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

const copy = pages.events;
const typePhotos = [photos.wedding, photos.party, photos.boardroom, photos.conference];

export async function generateMetadata({ params }: PageProps<"/[lang]/events">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return pageMetadata({ lang, route: "events", title: copy.title[lang], description: copy.metaDescription[lang], photo: photos.gala });
}

export default async function EventsPage({ params }: PageProps<"/[lang]/events">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <>
      <PageHero lang={lang} photo={photos.gala} kicker={copy.kicker[lang]} title={copy.title[lang]} />
      <Intro kicker={copy.kicker[lang]} text={copy.intro[lang]} />

      <section className="container-x grid gap-6 pb-28 sm:grid-cols-2 md:pb-36">
        {copy.types.map((t, i) => (
          <article key={t.title.en} className="group relative aspect-[4/5] overflow-hidden text-white sm:aspect-[5/6]" data-reveal>
            <Photo
              photo={typePhotos[i]}
              lang={lang}
              sizes="(min-width: 640px) 50vw, 100vw"
              className="absolute inset-0"
              imgClassName="transition-transform duration-[1400ms] ease-(--ease-lux) group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-8 md:p-10">
              <h2 className="text-4xl md:text-5xl">{t.title[lang]}</h2>
              <p className="mt-3 max-w-md leading-relaxed text-white/80">{t.text[lang]}</p>
            </div>
          </article>
        ))}
      </section>

      <SplitFeature
        dark
        lang={lang}
        photo={photos.bride}
        kicker={lang === "sr" ? "Planiranje" : "Planning"}
        title={lang === "sr" ? "Recite nam šta slavite" : "Tell us what you're celebrating"}
        text={
          lang === "sr"
            ? "Pošaljite nam datum, broj gostiju i vrstu događaja. Pripremićemo predlog menija, raspored sale i ponudu za smeštaj vaših gostiju."
            : "Send us the date, number of guests and type of event. We'll prepare a menu proposal, room layout and an accommodation offer for your guests."
        }
      >
        <Link href={href(lang, "contact")} className="btn btn-primary mt-10">
          {ui.enquire[lang]}
        </Link>
      </SplitFeature>

      <CtaBand lang={lang} photo={photos.meeting} />
    </>
  );
}
