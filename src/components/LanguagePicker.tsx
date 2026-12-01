"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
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
  return (
    <div className="relative border border-[#d8d8d8] transition-colors focus-within:border-ink hover:border-ink/40">
      <label htmlFor={id} className="pointer-events-none absolute top-3.5 left-6 text-[0.72rem] font-normal tracking-[0.12em] text-[#7d7d7d] uppercase">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full cursor-pointer appearance-none bg-transparent px-6 pt-9 pb-3.5 text-[1.3rem] font-normal text-[#3c3c3b] outline-none"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        className="pointer-events-none absolute top-1/2 right-6 h-6 w-6 -translate-y-1/2 text-[#3c3c3b]"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.2}
      >
        <path d="M4 8.5l8 7 8-7" />
      </svg>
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
      className="m-auto w-[calc(100%-2rem)] max-w-[800px] bg-white p-0 text-[#3c3c3b] backdrop:bg-black/90"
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
