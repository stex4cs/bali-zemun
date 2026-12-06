import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { htmlLang, type L10n, type Locale } from "@/lib/i18n";
import type { Photo as PhotoT } from "@/lib/images";
import { messenger, site, type Mobile } from "@/lib/site";
import { distances } from "@/content/location";
import { home, ui } from "@/content/copy";
import { faq, faqTitle } from "@/content/faq";
import { Photo } from "./Photo";
import { IconMail, IconPhone, IconPin, IconTelegram, IconViber, IconWhatsApp } from "./Icons";

export function PageHero({
  photo,
  lang,
  kicker,
  title,
}: {
  photo: PhotoT;
  lang: Locale;
  kicker: string;
  title: string;
}) {
  return (
    <section className="relative flex h-[72svh] min-h-[460px] items-end overflow-hidden text-white">
      <Photo photo={photo} lang={lang} priority className="absolute inset-0" imgClassName="kenburns" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-black/60" />
      <div className="container-x relative pb-14 md:pb-20">
        <p className="eyebrow fade-up text-white/85">{kicker}</p>
        <h1 className="fade-up mt-4 max-w-4xl text-[2.8rem] [animation-delay:120ms] sm:text-6xl md:text-7xl">
          {title}
        </h1>
      </div>
    </section>
  );
}

export function SectionHeading({
  kicker,
  title,
  text,
  align = "left",
  light = false,
}: {
  kicker?: string;
  title: string;
  text?: string;
  align?: "left" | "center";
  light?: boolean;
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl"} data-reveal>
      {kicker && <p className={`eyebrow ${light ? "text-bronze" : "text-bronze-dark"}`}>{kicker}</p>}
      <h2 className={`mt-4 text-[2.3rem] sm:text-5xl md:text-[3.4rem] ${light ? "text-ivory" : ""}`}>{title}</h2>
      {text && (
        <p className={`mt-6 text-[1.05rem] leading-relaxed ${light ? "text-ivory/75" : "text-ink/75"}`}>{text}</p>
      )}
    </div>
  );
}

export function Intro({ kicker, text }: { kicker: string; text: string }) {
  return (
    <section className="container-x py-24 md:py-32">
      <div className="mx-auto max-w-3xl text-center" data-reveal>
        <p className="eyebrow text-bronze-dark">{kicker}</p>
        <p className="mt-8 font-display text-[1.4rem] leading-snug text-ink/90 sm:text-[1.7rem] md:text-[1.95rem]">{text}</p>
      </div>
    </section>
  );
}

/** Image + text block; alternates sides with `reverse`. */
export function SplitFeature({
  photo,
  photo2,
  lang,
  kicker,
  title,
  text,
  cta,
  reverse = false,
  dark = false,
  id,
  children,
}: {
  id?: string;
  photo: PhotoT;
  photo2?: PhotoT;
  lang: Locale;
  kicker?: string;
  title: string;
  text: string;
  cta?: { href: string; label: string };
  reverse?: boolean;
  dark?: boolean;
  children?: ReactNode;
}) {
  return (
    <section id={id} className={`scroll-mt-20 ${dark ? "bg-forest text-ivory" : ""}`}>
      <div className="container-x grid items-center gap-12 py-24 md:grid-cols-12 md:gap-10 md:py-32">
        <div className={`relative md:col-span-7 ${reverse ? "md:order-2 md:col-start-6" : ""}`} data-reveal>
          <Photo photo={photo} lang={lang} sizes="(min-width: 768px) 58vw, 100vw" className="aspect-[4/5] sm:aspect-[5/4]" />
          {photo2 && (
            <Photo
              photo={photo2}
              lang={lang}
              sizes="(min-width: 768px) 20vw, 40vw"
              className={`absolute -bottom-10 hidden aspect-[3/4] w-[34%] border-8 md:block ${
                dark ? "border-forest" : "border-ivory"
              } ${reverse ? "-left-10" : "-right-10"}`}
            />
          )}
        </div>
        <div className={`md:col-span-5 ${reverse ? "md:order-1 md:col-start-1 md:pr-10" : "md:pl-14"}`}>
          <div data-reveal style={{ "--reveal-delay": "120ms" } as CSSProperties}>
            {kicker && <p className={`eyebrow ${dark ? "text-bronze" : "text-bronze-dark"}`}>{kicker}</p>}
            <h2 className="mt-4 text-[2.3rem] sm:text-5xl md:text-[3.2rem]">{title}</h2>
            <p className={`mt-6 text-[1.05rem] leading-relaxed ${dark ? "text-ivory/75" : "text-ink/75"}`}>{text}</p>
            {children}
            {cta && (
              <Link href={cta.href} className={`link-line mt-10 ${dark ? "text-ivory" : "text-ink"}`}>
                {cta.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FeatureGrid({
  items,
  lang,
  dark = false,
}: {
  items: { title: L10n; text: L10n }[];
  lang: Locale;
  dark?: boolean;
}) {
  return (
    <div className={`grid gap-px sm:grid-cols-2 lg:grid-cols-3 ${dark ? "bg-ivory/15" : "bg-stone"}`}>
      {items.map((f, i) => (
        <div
          key={f.title.en}
          className={`p-8 md:p-10 ${dark ? "bg-forest" : "bg-ivory"}`}
          data-reveal
          style={{ "--reveal-delay": `${(i % 3) * 90}ms` } as CSSProperties}
        >
          <p className={`font-display text-lg ${dark ? "text-bronze" : "text-bronze-dark"}`}>{String(i + 1).padStart(2, "0")}</p>
          <h3 className="mt-3 text-[1.75rem]">{f.title[lang]}</h3>
          <p className={`mt-3 leading-relaxed ${dark ? "text-ivory/70" : "text-ink/70"}`}>{f.text[lang]}</p>
        </div>
      ))}
    </div>
  );
}

export function Distances({ lang }: { lang: Locale }) {
  return (
    <ul className="divide-y divide-stone border-y border-stone">
      {distances.map((d) => (
        <li key={d.place.en} className="flex items-baseline justify-between gap-6 py-4">
          <span>{d.place[lang]}</span>
          <span className="shrink-0 text-sm text-muted">
            {ui.approx[lang]} {d.km} km · {d.min} min
          </span>
        </li>
      ))}
    </ul>
  );
}

export function MapEmbed({ lang, className = "" }: { lang: Locale; className?: string }) {
  return (
    <div className={`relative overflow-hidden bg-stone ${className}`}>
      <iframe
        title={`${ui.mapTitle[lang]} — ${site.name}`}
        src={`${site.mapsEmbed}&hl=${htmlLang[lang]}`}
        className="absolute inset-0 h-full w-full grayscale-[0.6] contrast-[1.05]"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}

/** WhatsApp / Viber / Telegram buttons for one mobile number. */
export function MessengerLinks({ mobile, lang, light = false }: { mobile: Mobile; lang: Locale; light?: boolean }) {
  const cls = `flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
    light ? "border-ivory/25 text-ivory/80 hover:border-bronze hover:text-bronze" : "border-stone text-ink/70 hover:border-bronze-dark hover:text-bronze-dark"
  }`;
  return (
    <span className="mt-2 flex gap-2">
      <a href={messenger.whatsapp(mobile, ui.whatsappGreeting[lang])} target="_blank" rel="noopener" aria-label={`WhatsApp ${mobile.display}`} className={cls}>
        <IconWhatsApp width={18} height={18} />
      </a>
      <a href={messenger.viber(mobile)} aria-label={`Viber ${mobile.display}`} className={cls}>
        <IconViber width={18} height={18} />
      </a>
      <a href={messenger.telegram(mobile)} target="_blank" rel="noopener" aria-label={`Telegram ${mobile.display}`} className={cls}>
        <IconTelegram width={18} height={18} />
      </a>
    </span>
  );
}

export function ContactLines({ lang, light = false }: { lang: Locale; light?: boolean }) {
  const muted = light ? "text-ivory/70" : "text-ink/70";
  const label = `block text-[0.68rem] tracking-[0.14em] uppercase ${light ? "text-ivory/45" : "text-muted"}`;
  return (
    <ul className="space-y-5">
      <li className="flex gap-4">
        <IconPin className="mt-0.5 shrink-0 text-bronze" />
        <a href={site.mapsUrl} target="_blank" rel="noopener" className={`${muted} hover:underline`}>
          {site.address.street}
          <br />
          {site.address.postalCode} {site.address.district}, {site.address.city[lang]}
        </a>
      </li>
      <li className="flex gap-4">
        <IconWhatsApp className="mt-0.5 shrink-0 text-bronze" />
        <div>
          <span className={label}>{ui.mobile[lang]}</span>
          {site.mobiles.map((m) => (
            <div key={m.digits} className="mt-2">
              <a href={messenger.tel(m)} className={`${muted} hover:underline`}>
                {m.display}
              </a>
              <MessengerLinks mobile={m} lang={lang} light={light} />
            </div>
          ))}
        </div>
      </li>
      <li className="flex gap-4">
        <IconMail className="mt-0.5 shrink-0 text-bronze" />
        <a href={`mailto:${site.email}`} className={`${muted} break-all hover:underline`}>
          {site.email}
        </a>
      </li>
    </ul>
  );
}

export function CtaBand({ lang, photo, message }: { lang: Locale; photo: PhotoT; message?: string }) {
  return (
    <section className="relative overflow-hidden text-white">
      <Photo photo={photo} lang={lang} className="absolute inset-0" />
      <div className="absolute inset-0 bg-forest/75" />
      <div className="container-x relative py-28 text-center md:py-36" data-reveal>
        <p className="eyebrow text-bronze">{site.shortName}</p>
        <h2 className="mx-auto mt-5 max-w-3xl text-[2.3rem] sm:text-5xl md:text-[3.4rem]">{home.ctaTitle[lang]}</h2>
        <p className="mx-auto mt-6 max-w-xl text-white/80">{home.ctaText[lang]}</p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a href={messenger.whatsapp(site.mobiles[0], message ?? ui.whatsappGreeting[lang])} target="_blank" rel="noopener" className="btn btn-primary">
            <IconWhatsApp width={18} height={18} /> {ui.messageUs[lang]}
          </a>
          <a href={messenger.tel(site.mobiles[0])} className="btn btn-outline-light">
            <IconPhone width={16} height={16} /> {site.mobiles[0].display}
          </a>
        </div>
      </div>
    </section>
  );
}

/** Frequently asked questions (native <details>, so answers are in the HTML for crawlers). */
export function Faq({ lang, className = "" }: { lang: Locale; className?: string }) {
  return (
    <section id="faq" className={`container-x scroll-mt-24 py-24 md:py-32 ${className}`}>
      <div className="grid gap-12 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-4">
          <SectionHeading kicker={site.shortName} title={faqTitle[lang]} />
        </div>
        <div className="md:col-span-8">
          <div className="divide-y divide-stone border-y border-stone">
            {faq.map((f) => (
              <details key={f.q.en} className="group py-1">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-xl leading-snug md:text-2xl [&::-webkit-details-marker]:hidden">
                  {f.q[lang]}
                  <span aria-hidden className="relative h-4 w-4 shrink-0 text-bronze-dark">
                    <span className="absolute top-1/2 left-0 h-px w-full bg-current" />
                    <span className="absolute top-0 left-1/2 h-full w-px bg-current transition-transform duration-300 group-open:scale-y-0" />
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 leading-relaxed text-ink/75">{linkContacts(f.a[lang], lang)}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Turns the hotel's phone numbers (→ WhatsApp) and e-mail address in a text into links. */
function linkContacts(text: string, lang: Locale): ReactNode[] {
  const escape = (v: string) => v.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const tokens = [...site.mobiles.map((m) => m.display), site.email];
  const parts = text.split(new RegExp(`(${tokens.map(escape).join("|")})`));
  const link = "text-ink underline decoration-bronze/60 underline-offset-4 hover:text-bronze-dark";
  return parts.map((part, i) => {
    const mobile = site.mobiles.find((m) => m.display === part);
    if (mobile)
      return (
        <a key={i} href={messenger.whatsapp(mobile, ui.whatsappGreeting[lang])} target="_blank" rel="noopener" className={`${link} whitespace-nowrap`}>
          {part}
        </a>
      );
    if (part === site.email)
      return (
        <a key={i} href={`mailto:${site.email}`} className={`${link} break-all`}>
          {part}
        </a>
      );
    return part;
  });
}
