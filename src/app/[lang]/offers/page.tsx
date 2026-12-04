import { notFound } from "next/navigation";
import { IconCheck, IconWhatsApp } from "@/components/Icons";
import { enquiryLink } from "@/content/enquiry";
import { Photo } from "@/components/Photo";
import { CtaBand, Intro, PageHero } from "@/components/Sections";
import { pages, ui } from "@/content/copy";
import { offers } from "@/content/offers";
import { hasLocale } from "@/lib/i18n";
import { photos } from "@/lib/images";
import { photo } from "@/content/room-photos";
import { getRoom } from "@/content/rooms";

const hero = photo("03", "057", getRoom("presidential-suite")!.name);
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, jsonLd } from "@/lib/schema";
import { bookingUrl } from "@/lib/site";

const copy = pages.offers;

export async function generateMetadata({ params }: PageProps<"/[lang]/offers">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return pageMetadata({ lang, route: "offers", title: copy.title[lang], description: copy.metaDescription[lang], photo: hero });
}

export default async function OffersPage({ params }: PageProps<"/[lang]/offers">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema(lang, "offers")) }} />
      <PageHero lang={lang} photo={hero} kicker={copy.kicker[lang]} title={copy.title[lang]} />
      <Intro kicker={copy.kicker[lang]} text={copy.intro[lang]} />

      <div className="pb-16">
        {offers.map((o, i) => (
          <section key={o.id} id={o.id} className="container-x scroll-mt-24 grid items-center gap-10 py-14 md:grid-cols-12 md:py-20">
            <div className={`md:col-span-6 ${i % 2 ? "md:order-2 md:col-start-7" : ""}`} data-reveal>
              <Photo photo={o.photo} lang={lang} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[5/4]" />
            </div>
            <div className={`md:col-span-5 ${i % 2 ? "md:order-1 md:col-start-1" : "md:col-start-8"}`} data-reveal>
              <p className="font-display text-lg text-bronze-dark">{String(i + 1).padStart(2, "0")}</p>
              <h2 className="mt-2 text-4xl md:text-5xl">{o.title[lang]}</h2>
              <p className="mt-5 leading-relaxed text-ink/75">{o.text[lang]}</p>
              <p className="eyebrow mt-8 mb-4 text-muted">{ui.includes[lang]}</p>
              <ul className="space-y-3">
                {o.includes[lang].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <IconCheck width={18} height={18} className="mt-0.5 shrink-0 text-bronze" /> {item}
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex flex-wrap gap-4">
                <a href={enquiryLink(lang, "offer", o.title[lang])} target="_blank" rel="noopener" className="btn btn-primary">
                  <IconWhatsApp width={18} height={18} /> {ui.enquire[lang]}
                </a>
                <a href={bookingUrl({ lang })} target="_blank" rel="noopener" className="btn btn-outline">
                  {ui.checkAvailability[lang]}
                </a>
              </div>
            </div>
          </section>
        ))}
      </div>

      <CtaBand lang={lang} photo={photos.pool} />
    </>
  );
}
