import Link from "next/link";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/Lightbox";
import { CtaBand, FeatureGrid, Intro, PageHero, SectionHeading, SplitFeature } from "@/components/Sections";
import { pages, ui } from "@/content/copy";
import { hasLocale } from "@/lib/i18n";
import { photos } from "@/lib/images";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, jsonLd } from "@/lib/schema";
import { enquiryLink, enquiryText } from "@/content/enquiry";
import { getOffer } from "@/content/offers";
import { IconWhatsApp } from "@/components/Icons";

const copy = pages.wellness;

export async function generateMetadata({ params }: PageProps<"/[lang]/wellness-spa">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return pageMetadata({ lang, route: "wellness", title: copy.title[lang], description: copy.metaDescription[lang], photo: photos.poolWaterfall });
}

export default async function WellnessPage({ params }: PageProps<"/[lang]/wellness-spa">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema(lang, "wellness")) }} />
      <PageHero lang={lang} photo={photos.poolWaterfall} kicker={copy.kicker[lang]} title={copy.title[lang]} />
      <Intro kicker={copy.kicker[lang]} text={copy.intro[lang]} />

      <section className="bg-forest py-24 text-ivory md:py-32">
        <div className="container-x">
          <div className="mb-14">
            <SectionHeading light kicker={copy.title[lang]} title={copy.featuresTitle[lang]} />
          </div>
          <FeatureGrid dark lang={lang} items={copy.features} />
        </div>
      </section>

      <SplitFeature
        lang={lang}
        id="masaze"
        photo={photos.massageCouple}
        photo2={photos.facial}
        kicker={copy.massageKicker[lang]}
        title={copy.massageTitle[lang]}
        text={copy.massageText[lang]}
      >
        <ul className="mt-8 grid grid-cols-1 gap-y-3 text-[0.95rem] text-ink/80 sm:grid-cols-2 sm:gap-x-6">
          {copy.massageList[lang].map((m) => (
            <li key={m} className="flex items-center gap-3">
              <span className="h-px w-5 shrink-0 bg-bronze" aria-hidden />
              {m}
            </li>
          ))}
        </ul>
        <a
          href={enquiryLink(lang, "massage")}
          target="_blank"
          rel="noopener"
          className="btn btn-primary mt-10"
        >
          <IconWhatsApp width={18} height={18} /> {ui.messageUs[lang]}
        </a>
      </SplitFeature>

      <section className="container-x pb-24 md:pb-32">
        <Gallery
          lang={lang}
          layout="strip"
          items={[photos.massageOil, photos.goldMask, photos.maderotherapy, photos.treatmentRoom, photos.massageCouple2, photos.pressotherapy, photos.massage].map((photo) => ({ photo }))}
        />
      </section>

      <SplitFeature
        reverse
        lang={lang}
        photo={photos.ring}
        photo2={photos.ringAbove}
        kicker={copy.gymKicker[lang]}
        title={copy.gymTitle[lang]}
        text={copy.gymText[lang]}
      />

      <section className="bg-sand py-20 md:py-24">
        <div className="container-x">
          <Gallery lang={lang} layout="strip" items={[photos.ringAbove, photos.ring, photos.punchBag, photos.ring2, photos.spaEntrance].map((photo) => ({ photo }))} />
        </div>
      </section>

      <SplitFeature
        lang={lang}
        photo={photos.poolLoungers}
        photo2={photos.spaEntrance}
        kicker={copy.dayPassKicker[lang]}
        title={copy.dayPassTitle[lang]}
        text={copy.dayPassText[lang]}
      >
        <div className="mt-10 flex flex-wrap gap-4">
          <a href={enquiryLink(lang, "offer", getOffer("spa-day").title[lang])} target="_blank" rel="noopener" className="btn btn-primary">
            <IconWhatsApp width={18} height={18} /> {ui.enquire[lang]}
          </a>
          <Link href={`${href(lang, "offers")}#spa-day`} className="btn btn-outline">
            {pages.offers.kicker[lang]}
          </Link>
        </div>
      </SplitFeature>

      <section className="container-x pb-24 md:pb-32">
        <Gallery
          lang={lang}
          layout="strip"
          items={[photos.pool2, photos.pool, photos.pool3, photos.poolPalm, photos.poolLounge, photos.poolWaterfall].map((photo) => ({ photo }))}
        />
      </section>

      <CtaBand lang={lang} photo={photos.pool3} message={enquiryText(lang, "wellness")} />
    </>
  );
}
