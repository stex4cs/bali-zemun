import Link from "next/link";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/Lightbox";
import { CtaBand, FeatureGrid, Intro, PageHero, SectionHeading, SplitFeature } from "@/components/Sections";
import { pages, ui } from "@/content/copy";
import { hasLocale } from "@/lib/i18n";
import { photos } from "@/lib/images";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

const copy = pages.wellness;

export async function generateMetadata({ params }: PageProps<"/[lang]/wellness-spa">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return pageMetadata({ lang, route: "wellness", title: copy.title[lang], description: copy.metaDescription[lang], photo: photos.sauna });
}

export default async function WellnessPage({ params }: PageProps<"/[lang]/wellness-spa">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <>
      <PageHero lang={lang} photo={photos.sauna} kicker={copy.kicker[lang]} title={copy.title[lang]} />
      <Intro kicker={copy.kicker[lang]} text={copy.intro[lang]} />

      <section className="bg-forest py-24 text-ivory md:py-32">
        <div className="container-x">
          <div className="mb-14">
            <SectionHeading light kicker={copy.title[lang]} title={lang === "sr" ? "Sve za telo i duh" : "Everything for body and mind"} />
          </div>
          <FeatureGrid dark lang={lang} items={copy.features} />
        </div>
      </section>

      <SplitFeature
        lang={lang}
        photo={photos.relax}
        photo2={photos.facial}
        kicker={lang === "sr" ? "Dnevni spa" : "Spa day pass"}
        title={copy.dayPassTitle[lang]}
        text={copy.dayPassText[lang]}
      >
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href={href(lang, "contact")} className="btn btn-primary">
            {ui.enquire[lang]}
          </Link>
          <Link href={`${href(lang, "offers")}#spa-day`} className="btn btn-outline">
            {pages.offers.kicker[lang]}
          </Link>
        </div>
      </SplitFeature>

      <section className="container-x pb-24 md:pb-32">
        <Gallery
          lang={lang}
          layout="strip"
          items={[photos.saunaDetail, photos.robe, photos.serum, photos.facial, photos.relax, photos.sauna].map((photo) => ({ photo }))}
        />
      </section>

      <CtaBand lang={lang} photo={photos.robe} />
    </>
  );
}
