import { notFound } from "next/navigation";
import { Gallery } from "@/components/Lightbox";
import { Photo } from "@/components/Photo";
import { CtaBand, Intro, PageHero } from "@/components/Sections";
import { enquiryText } from "@/content/enquiry";
import { pages } from "@/content/copy";
import { hasLocale } from "@/lib/i18n";
import { photos } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, jsonLd } from "@/lib/schema";

const copy = pages.dining;
const venuePhotos = [photos.restaurant, photos.poolLounge, photos.lobby2, photos.table];

export async function generateMetadata({ params }: PageProps<"/[lang]/dining">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return pageMetadata({ lang, route: "dining", title: copy.title[lang], description: copy.metaDescription[lang], photo: photos.restaurant2 });
}

export default async function DiningPage({ params }: PageProps<"/[lang]/dining">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema(lang, "dining")) }} />
      <PageHero lang={lang} photo={photos.restaurant2} kicker={copy.kicker[lang]} title={copy.title[lang]} />
      <Intro kicker={copy.kicker[lang]} text={copy.intro[lang]} />

      <section className="container-x grid gap-x-10 gap-y-20 pb-28 md:grid-cols-2 md:pb-36">
        {copy.venues.map((v, i) => (
          <article key={v.title.en} className={i % 2 === 1 ? "md:mt-28" : ""} data-reveal>
            <Photo photo={venuePhotos[i]} lang={lang} sizes="(min-width: 768px) 45vw, 100vw" className="aspect-[4/5]" />
            <p className="mt-8 font-display text-lg text-bronze-dark">{String(i + 1).padStart(2, "0")}</p>
            <h2 className="mt-2 text-4xl md:text-5xl">{v.title[lang]}</h2>
            <p className="mt-4 max-w-lg leading-relaxed text-ink/75">{v.text[lang]}</p>
          </article>
        ))}
      </section>

      <section className="bg-sand py-24 md:py-28">
        <div className="container-x">
          <Gallery
            lang={lang}
            layout="strip"
            items={[photos.restaurant3, photos.fireplace, photos.table2, photos.bar, photos.restaurant, photos.table].map((photo) => ({ photo }))}
          />
        </div>
      </section>

      <CtaBand lang={lang} photo={photos.fireplace} message={enquiryText(lang, "dining")} />
    </>
  );
}
