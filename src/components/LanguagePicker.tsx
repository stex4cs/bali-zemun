"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { localeNames, locales, type Locale } from "@/lib/i18n";
import { setCurrency, useCurrency } from "@/lib/currency";
import { switchLocalePath } from "@/lib/routes";
import { currencies, type Currency } from "@/lib/site";
import { ui } from "@/content/copy";
import { IconClose } from "./Icons";

const currencyLabel: Record<Currency, string> = {
  EUR: "EUR (€)",
  RSD: "RSD (дин.)",
  USD: "USD ($)",
  GBP: "GBP (£)",
  CHF: "CHF (Fr.)",
};

/** Custom dropdown (listbox) so the open list matches the site design on every OS. */
function SelectBox({
  id,
  label,
  value,
  onChange,
  options,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const current = options.find((o) => o.value === value);

  function openList() {
    setActive(Math.max(0, options.findIndex((o) => o.value === value)));
    setOpen(true);
    requestAnimationFrame(() => list.current?.focus());
  }
  function choose(i: number) {
    onChange(options[i].value);
    setOpen(false);
    button.current?.focus();
  }

  // Close when clicking anywhere else.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  function onListKey(e: KeyboardEvent) {
    if (e.key === "ArrowDown") setActive((i) => Math.min(options.length - 1, i + 1));
    else if (e.key === "ArrowUp") setActive((i) => Math.max(0, i - 1));
    else if (e.key === "Home") setActive(0);
    else if (e.key === "End") setActive(options.length - 1);
    else if (e.key === "Enter" || e.key === " ") choose(active);
    else if (e.key === "Escape") {
      // Close only the list, not the whole dialog.
      e.stopPropagation();
      setOpen(false);
      button.current?.focus();
    } else if (e.key === "Tab") setOpen(false);
    else return;
    e.preventDefault();
  }

  return (
    <div ref={root} className={`relative ${open ? "z-20" : ""}`}>
      <button
        ref={button}
        type="button"
        id={id}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={(e) => {
          if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
            e.preventDefault();
            openList();
          }
        }}
        className={`relative block w-full border bg-white px-6 pt-3.5 pb-3.5 text-left transition-colors ${
          open ? "border-[#3c3c3b]/40" : "border-[#d8d8d8] hover:border-[#3c3c3b]/40"
        }`}
      >
        <span className="block text-[0.72rem] font-normal tracking-[0.12em] text-[#7d7d7d] uppercase">{label}</span>
        <span className="mt-1 block text-[1.3rem] font-normal text-[#3c3c3b]">{current?.label}</span>
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          className={`pointer-events-none absolute top-1/2 right-6 h-6 w-6 -translate-y-1/2 text-[#3c3c3b] transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          strokeWidth={1.2}
        >
          <path d="M4 8.5l8 7 8-7" />
        </svg>
      </button>
      {open && (
        <ul
          ref={list}
          id={`${id}-list`}
          role="listbox"
          tabIndex={-1}
          aria-labelledby={id}
          aria-activedescendant={`${id}-opt-${active}`}
          onKeyDown={onListKey}
          className="absolute inset-x-0 top-full mt-6 border border-[#d8d8d8] bg-[#fffdfb] py-2 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.35)] outline-none"
        >
          {options.map((o, i) => (
            <li
              key={o.value}
              id={`${id}-opt-${i}`}
              role="option"
              aria-selected={o.value === value}
              onPointerEnter={() => setActive(i)}
              onClick={() => choose(i)}
              className={`flex cursor-pointer items-center justify-between px-6 py-5 text-[1.15rem] font-normal tracking-[0.06em] uppercase transition-colors ${
                i === active ? "bg-[#f3ede4] text-[#3c3c3b]" : "text-[#3c3c3b]"
              }`}
            >
              {o.label}
              {o.value === value && (
                <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5 text-bronze" fill="none" stroke="currentColor" strokeWidth={1.5}>
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Language & currency dialog, controlled by `open`. */
export function LanguagePicker({ lang, open, onClose }: { lang: Locale; open: boolean; onClose: () => void }) {
  const id = useId();
  const ref = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const currency = useCurrency();
  const [nextLang, setNextLang] = useState<Locale>(lang);
  const [nextCurrency, setNextCurrency] = useState<Currency>(currency);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setNextLang(lang);
      setNextCurrency(currency);
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open, lang, currency]);

  function confirm() {
    setCurrency(nextCurrency);
    onClose();
    if (nextLang !== lang) router.push(switchLocalePath(pathname, nextLang));
  }

  return (
    <dialog
      ref={ref}
      aria-labelledby={`${id}-title`}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="m-auto w-[calc(100%-2rem)] max-w-[800px] overflow-visible bg-white p-0 text-[#3c3c3b] backdrop:bg-black/90"
    >
      <div className="relative px-6 pt-16 pb-12 sm:px-12 sm:pt-20 sm:pb-16">
        <button
          type="button"
          onClick={onClose}
          aria-label={ui.close[lang]}
          className="absolute top-6 right-6 p-2 text-[#3c3c3b] transition-opacity hover:opacity-60 sm:top-14 sm:right-12"
        >
          <IconClose width={34} height={34} strokeWidth={1.4} />
        </button>
        <h2
          id={`${id}-title`}
          className="mx-auto max-w-xl text-center font-sans text-[2rem] leading-tight font-normal tracking-normal sm:text-[3.2rem]"
        >
          {ui.pickerTitle[lang]}
        </h2>
        <div className="mt-12 space-y-6">
          <SelectBox
            id={`${id}-lang`}
            label={ui.language[lang]}
            value={nextLang}
            onChange={(v) => setNextLang(v as Locale)}
            options={locales.map((l) => ({ value: l, label: localeNames[l] }))}
          />
          <SelectBox
            id={`${id}-cur`}
            label={ui.currency[lang]}
            value={nextCurrency}
            onChange={(v) => setNextCurrency(v as Currency)}
            options={currencies.map((c) => ({ value: c, label: currencyLabel[c] }))}
          />
        </div>
        <button
          type="button"
          onClick={confirm}
          className="mt-12 w-full bg-[#3c3c3b] py-6 text-[1.15rem] font-normal tracking-[0.12em] text-white uppercase transition-colors hover:bg-ink"
        >
          {ui.confirm[lang]}
        </button>
      </div>
    </dialog>
  );
}
