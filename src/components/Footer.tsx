import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/routes";
import { site } from "@/lib/site";
import { footer, nav, ui } from "@/content/copy";
import { Logo } from "./Logo";
import { ContactLines } from "./Sections";

export function Footer({ lang }: { lang: Locale }) {
  return (
    <footer className="bg-forest text-ivory">
      <div className="container-x grid gap-14 py-20 md:grid-cols-12 md:py-24">
        <div className="md:col-span-4">
          <Link href={href(lang, "home")} aria-label={site.name}>
            <Logo />
          </Link>
          <p className="mt-8 max-w-xs leading-relaxed text-ivory/65">{footer.tagline[lang]}</p>
          <p className="mt-6 text-bronze" aria-label={`${site.stars} ★`}>
            {"★".repeat(site.stars)}
          </p>
        </div>
        <div className="md:col-span-3">
          <p className="eyebrow mb-6 text-bronze">{footer.explore[lang]}</p>
          <ul className="space-y-3">
            {nav.map((item) => (
              <li key={item.key}>
                <Link href={href(lang, item.key)} className="text-ivory/70 transition-colors hover:text-ivory">
                  {item.label[lang]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="eyebrow mb-6 text-bronze">{footer.contact[lang]}</p>
          <ContactLines lang={lang} light />
        </div>
        <div className="md:col-span-2">
          <p className="eyebrow mb-6 text-bronze">{footer.info[lang]}</p>
          <ul className="space-y-3 text-ivory/70">
            <li>{footer.checkInOut[lang]}</li>
            <li>{ui.reception[lang]}</li>
            <li>{footer.parking[lang]}</li>
            <li>{footer.pets[lang]}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <div className="container-x flex flex-col gap-3 py-6 text-xs text-ivory/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {site.name}. {footer.rights[lang]}
          </p>
          <p>
            {lang === "sr" ? site.address.street : site.address.streetEn}, {site.address.postalCode} {lang === "sr" ? "Zemun, Beograd" : "Zemun, Belgrade"}
          </p>
        </div>
      </div>
    </footer>
  );
}
