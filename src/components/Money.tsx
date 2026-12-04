"use client";

import { useEffect, useState } from "react";
import { useCurrency } from "@/lib/currency";
import { htmlLang, type Locale } from "@/lib/i18n";
import type { Currency } from "@/lib/site";
import { ui } from "@/content/copy";

type Rates = Partial<Record<Currency, number>>;

// One request per page view, shared by every price on the page.
let ratesPromise: Promise<Rates> | null = null;
const loadRates = () =>
  (ratesPromise ??= fetch("/api/rates")
    .then((r) => (r.ok ? r.json() : { rates: {} }))
    .then((d: { rates: Rates }) => d.rates)
    .catch(() => {
      ratesPromise = null;
      return {};
    }));

function useRates() {
  const [rates, setRates] = useState<Rates>({ EUR: 1 });
  useEffect(() => {
    let live = true;
    loadRates().then((r) => live && setRates({ ...r, EUR: 1 }));
    return () => {
      live = false;
    };
  }, []);
  return rates;
}

/** The currency prices are shown in: the visitor's choice once its rate is known, EUR until then. */
function useDisplayCurrency() {
  const chosen = useCurrency();
  const rates = useRates();
  return chosen !== "EUR" && rates[chosen] ? { currency: chosen, rate: rates[chosen]! } : { currency: "EUR" as Currency, rate: 1 };
}

export function formatMoney(eur: number, currency: Currency, rate: number, lang: Locale) {
  if (currency === "EUR") return `${eur} €`;
  const value = currency === "RSD" ? Math.round((eur * rate) / 10) * 10 : Math.round(eur * rate);
  return new Intl.NumberFormat(htmlLang[lang], { style: "currency", currency, maximumFractionDigits: 0 }).format(value);
}

/** A price set in euros, shown in the visitor's chosen currency. */
export function Money({ eur, lang }: { eur: number; lang: Locale }) {
  const { currency, rate } = useDisplayCurrency();
  return <span title={currency === "EUR" ? undefined : `${eur} €`}>{formatMoney(eur, currency, rate, lang)}</span>;
}

/** Note under rate tables: in EUR by default, or "converted at today's rate". */
export function RatesNote({ lang, className = "" }: { lang: Locale; className?: string }) {
  const { currency } = useDisplayCurrency();
  return <p className={className}>{currency === "EUR" ? ui.ratesNote[lang] : ui.ratesConverted[lang]}</p>;
}
