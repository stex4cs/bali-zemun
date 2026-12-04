import { notFound } from "next/navigation";
import { ContactForm } from "@/components/ContactForm";
import { ContactLines, Distances, Faq, MapEmbed, PageHero } from "@/components/Sections";
import { breadcrumbSchema, hotelSchema, jsonLd } from "@/lib/schema";
import { home, pages, ui } from "@/content/copy";
import { hasLocale } from "@/lib/i18n";
import { photos } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

const copy = pages.contact;

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return pageMetadata({ lang, route: "contact", title: copy.title[lang], description: copy.metaDescription[lang], photo: photos.facade });
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(hotelSchema(lang), breadcrumbSchema(lang, "contact")) }} />
      <PageHero lang={lang} photo={photos.facade} kicker={copy.kicker[lang]} title={copy.title[lang]} />

      <section className="container-x grid gap-16 py-20 md:grid-cols-12 md:gap-10 md:py-28">
        <div className="md:col-span-4">
          <p className="text-[1.05rem] leading-relaxed text-ink/75">{copy.intro[lang]}</p>
          <div className="mt-10">
            <p className="eyebrow mb-5 text-bronze-dark">{site.name}</p>
            <ContactLines lang={lang} />
          </div>
          <div className="mt-10 border-t border-stone pt-8 text-sm text-ink/70">
            <p className="eyebrow mb-3 text-muted">{ui.reception[lang]}</p>
            <p>
              {ui.checkInFrom[lang]} {site.checkIn} · {ui.checkOutBy[lang]} {site.checkOut}
            </p>
          </div>
        </div>
        <div className="md:col-span-7 md:col-start-6">
          <h2 className="mb-10 text-4xl md:text-5xl">{copy.formTitle[lang]}</h2>
          <ContactForm lang={lang} />
        </div>
      </section>

      <section className="bg-sand">
        <div className="container-x grid gap-14 py-20 md:grid-cols-12 md:gap-10 md:py-28">
          <div className="md:col-span-5">
            <p className="eyebrow text-bronze-dark">Altina · Zemun</p>
            <h2 className="mt-4 text-4xl md:text-5xl">{copy.gettingHere[lang]}</h2>
            <p className="mt-6 leading-relaxed text-ink/75">{copy.gettingHereText[lang]}</p>
            <p className="eyebrow mt-10 mb-4 text-muted">{home.distancesTitle[lang]}</p>
            <Distances lang={lang} />
            <a href={site.mapsUrl} target="_blank" rel="noopener" className="link-line mt-8">
              {ui.getDirections[lang]}
            </a>
          </div>
          <div className="md:col-span-7 md:pl-8">
            <MapEmbed lang={lang} className="h-[420px] md:h-full md:min-h-[560px]" />
          </div>
        </div>
      </section>

      <Faq lang={lang} />
    </>
  );
}
