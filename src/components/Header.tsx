"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useCurrency } from "@/lib/currency";
import { localeNames, type Locale } from "@/lib/i18n";
import { href } from "@/lib/routes";
import { messenger, site } from "@/lib/site";
import { nav, ui } from "@/content/copy";
import { enquiryForPath } from "@/content/enquiry";
import { BookingForm } from "./BookingForm";
import { IconClose, IconMail, IconWhatsApp } from "./Icons";
import { LanguagePicker } from "./LanguagePicker";
import { Logo } from "./Logo";

export function Header({ lang }: { lang: Locale }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const currency = useCurrency();
  const [barHidden, setBarHidden] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const message = enquiryForPath(pathname, lang);

  // Focus the panel itself, so the close button doesn't open with a focus ring.
  const openBooking = () => {
    dialogRef.current?.showModal();
    dialogRef.current?.focus();
  };

  useEffect(() => {
    // The phone booking bar slides away while scrolling down and returns on the way up
    // (and at the very top/bottom). Besides being less intrusive, this keeps it out of
    // the way while iOS Safari collapses its toolbar, when fixed bottom bars can float
    // above the screen edge with page content showing underneath.
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      const nearEdge = y < 120 || window.innerHeight + y >= document.documentElement.scrollHeight - 160;
      if (nearEdge || y - lastY < -8) setBarHidden(false);
      else if (y - lastY > 8) setBarHidden(true);
      if (Math.abs(y - lastY) > 8 || nearEdge) lastY = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu on navigation.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const solid = scrolled && !menuOpen;

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-ivory focus:px-4 focus:py-2"
      >
        {ui.skipToContent[lang]}
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,box-shadow,padding] duration-500 ease-(--ease-lux) ${
          solid
            ? "bg-ivory/95 text-ink shadow-[0_1px_0_rgba(0,0,0,0.06)] backdrop-blur-md"
            : "bg-gradient-to-b from-black/45 to-transparent text-white"
        } ${menuOpen ? "text-white!" : ""}`}
      >
        <div className={`container-x flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr] ${solid ? "py-3" : "py-5"} transition-[padding] duration-500`}>
          <div className="order-last flex items-center gap-6 md:order-none">
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              aria-label={menuOpen ? ui.close[lang] : ui.menu[lang]}
              className="group -mr-2 flex items-center gap-3 p-2 md:mr-0 md:p-0"
            >
              <span className="relative block h-3 w-7" aria-hidden>
                <span
                  className={`absolute left-0 h-px w-full bg-current transition-transform duration-500 ${menuOpen ? "top-1.5 rotate-45" : "top-0"}`}
                />
                <span
                  className={`absolute left-0 h-px bg-current transition-all duration-500 ${menuOpen ? "top-1.5 w-full -rotate-45" : "top-3 w-5 group-hover:w-full"}`}
                />
              </span>
              <span className="eyebrow hidden sm:inline">{menuOpen ? ui.close[lang] : ui.menu[lang]}</span>
            </button>
          </div>

          <Link href={href(lang, "home")} aria-label={site.name} className="md:justify-self-center">
            <Logo />
          </Link>

          <div className="hidden items-center justify-end gap-6 md:flex">
            <button
              type="button"
              onClick={() => setPickerOpen(true)}
              className="eyebrow hidden items-center gap-2 opacity-80 transition-opacity hover:opacity-100 sm:flex"
              aria-label={`${ui.language[lang]} / ${ui.currency[lang]}`}
            >
              <svg aria-hidden viewBox="0 0 24 24" width={15} height={15} fill="none" stroke="currentColor" strokeWidth={1.3}>
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
              </svg>
              {lang.toUpperCase()} · {currency}
            </button>
            <a
              href={messenger.whatsapp(site.mobiles[0], message)}
              target="_blank"
              rel="noopener"
              className="hidden lg:flex items-center gap-2 eyebrow opacity-80 hover:opacity-100"
              aria-label={`WhatsApp ${site.mobiles[0].display}`}
            >
              <IconWhatsApp width={17} height={17} />
              <span className="tracking-[0.12em]">{site.mobiles[0].display}</span>
            </a>
            <button
              type="button"
              onClick={openBooking}
              className={`btn min-h-0! px-6! py-2.5! ${solid ? "btn-primary" : "btn-outline-light"}`}
            >
              {ui.book[lang]}
            </button>
          </div>
        </div>
      </header>

      {/* Phone: sticky booking bar at the bottom of the screen */}
      <div
        className={`fixed inset-x-0 bottom-0 z-30 flex transition-[translate,opacity] duration-500 ease-(--ease-lux) md:hidden ${
          menuOpen || barHidden ? "pointer-events-none translate-y-[calc(100%+3rem)] opacity-0" : ""
        }`}
      >
        <button
          type="button"
          onClick={openBooking}
          className="flex-1 bg-bronze pt-[1.15rem] pb-[calc(1.15rem+env(safe-area-inset-bottom))] text-[0.85rem] font-normal tracking-[0.2em] text-white uppercase active:bg-bronze-dark"
        >
          {ui.bookStay[lang]}
        </button>
        <a
          href={messenger.whatsapp(site.mobiles[0], message)}
          target="_blank"
          rel="noopener"
          aria-label={ui.messageUs[lang]}
          className="flex w-[4.5rem] items-center justify-center bg-[#3c3c3b] pb-[env(safe-area-inset-bottom)] text-white active:bg-ink"
        >
          <IconWhatsApp width={24} height={24} />
        </a>
      </div>

      {/* Full-screen menu */}
      <div
        id="site-menu"
        className={`fixed inset-0 z-40 bg-forest text-ivory transition-[opacity,visibility] duration-700 ease-(--ease-lux) ${
          menuOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div className="container-x flex h-full flex-col justify-between overflow-y-auto pt-28 pb-10 md:flex-row md:items-end md:pt-36 md:pb-16">
          <nav aria-label={ui.menu[lang]}>
            <ul className="space-y-1 md:space-y-2">
              {nav.map((item, i) => (
                <li
                  key={item.key}
                  className={`transition-[opacity,transform] duration-700 ease-(--ease-lux) ${menuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
                  style={{ transitionDelay: menuOpen ? `${120 + i * 55}ms` : "0ms" }}
                >
                  <Link
                    href={href(lang, item.key)}
                    className="font-display text-4xl leading-tight text-ivory/85 transition-colors hover:text-bronze sm:text-5xl md:text-6xl"
                  >
                    {item.label[lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-12 space-y-6 text-sm md:mt-0 md:text-right">
            <div>
              <p className="eyebrow mb-2 text-bronze">{ui.address[lang]}</p>
              <p className="text-ivory/80">
                {site.address.street}
                <br />
                {site.address.postalCode} {site.address.district}, {site.address.city[lang]}
              </p>
            </div>
            <div>
              <p className="eyebrow mb-2 text-bronze">{ui.reception[lang]}</p>
              {site.mobiles.map((m) => (
                <a key={m.digits} href={messenger.whatsapp(m, message)} target="_blank" rel="noopener" className="flex items-center gap-2 text-ivory/80 hover:text-ivory md:justify-end">
                  <IconWhatsApp width={15} height={15} /> {m.display}
                </a>
              ))}
              <a href={`mailto:${site.email}`} className="block text-ivory/80 hover:text-ivory">
                {site.email}
              </a>
            </div>
            <button
              type="button"
              onClick={() => setPickerOpen(true)}
              className="eyebrow inline-flex items-center gap-2 border border-ivory/30 px-4 py-2.5 text-ivory/80 transition-colors hover:border-ivory hover:text-ivory"
            >
              {localeNames[lang]} · {currency}
            </button>
          </div>
        </div>
      </div>

      <LanguagePicker lang={lang} open={pickerOpen} onClose={() => setPickerOpen(false)} />

      {/* Booking panel */}
      <dialog
        ref={dialogRef}
        tabIndex={-1}
        className="m-0 ml-auto outline-none h-dvh max-h-none w-full max-w-md bg-ivory p-0 text-ink backdrop:bg-black/50 backdrop:backdrop-blur-sm"
        onClick={(e) => e.target === dialogRef.current && dialogRef.current?.close()}
        aria-labelledby="booking-title"
      >
        <div className="flex h-full flex-col p-8 md:p-10">
          <div className="flex items-start justify-between">
            <div>
              <p className="eyebrow text-bronze-dark">{site.shortName}</p>
              <h2 id="booking-title" className="mt-3 text-4xl">
                {ui.bookStay[lang]}
              </h2>
            </div>
            <button type="button" onClick={() => dialogRef.current?.close()} aria-label={ui.close[lang]} className="p-2 -mr-2">
              <IconClose />
            </button>
          </div>
          <div className="mt-10">
            <BookingForm lang={lang} variant="stacked" onDone={() => dialogRef.current?.close()} />
            <p className="mt-3 text-xs text-muted">{ui.bookingNote[lang]}</p>
          </div>
          <div className="mt-auto border-t border-stone pt-6 text-sm">
            <p className="eyebrow mb-3 text-muted">{ui.reception[lang]}</p>
            {site.mobiles.map((m) => (
              <a key={m.digits} href={messenger.whatsapp(m, message)} target="_blank" rel="noopener" className="flex items-center gap-3 py-1 hover:text-bronze-dark">
                <IconWhatsApp width={18} height={18} /> {m.display}
              </a>
            ))}
            <a href={`mailto:${site.email}`} className="flex items-center gap-3 py-1 hover:text-bronze-dark">
              <IconMail width={18} height={18} /> {site.email}
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
