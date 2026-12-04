import { currencies, type Currency } from "@/lib/site";

/*
 * Exchange rates for showing prices in the visitor's currency (prices are set in EUR).
 * Sources are free and need no API key:
 *  - fawazahmed0/currency-api (daily, via jsDelivr, with a Cloudflare Pages mirror)
 *  - kurs.resenje.org — the National Bank of Serbia's official middle rate for RSD
 * Cached on the server and refreshed every 6 hours.
 */

export const revalidate = 21600;

type Rates = Partial<Record<Currency, number>>;
const REVALIDATE = { next: { revalidate } };

async function fromCurrencyApi(): Promise<{ date: string; rates: Rates } | null> {
  for (const url of [
    "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/eur.json",
    "https://latest.currency-api.pages.dev/v1/currencies/eur.json",
  ]) {
    try {
      const res = await fetch(url, { ...REVALIDATE, signal: AbortSignal.timeout(5000) });
      if (!res.ok) continue;
      const data = (await res.json()) as { date: string; eur: Record<string, number> };
      const rates: Rates = {};
      for (const c of currencies) {
        const r = c === "EUR" ? 1 : data.eur[c.toLowerCase()];
        if (typeof r === "number" && r > 0) rates[c] = r;
      }
      return { date: data.date, rates };
    } catch {}
  }
  return null;
}

async function nbsDinarRate(): Promise<number | null> {
  try {
    const res = await fetch("https://kurs.resenje.org/api/v1/currencies/eur/rates/today", {
      ...REVALIDATE,
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { exchange_middle?: number };
    return typeof data.exchange_middle === "number" && data.exchange_middle > 0 ? data.exchange_middle : null;
  } catch {
    return null;
  }
}

export async function GET() {
  const [api, rsd] = await Promise.all([fromCurrencyApi(), nbsDinarRate()]);
  const rates: Rates = { ...(api?.rates ?? {}), EUR: 1 };
  if (rsd) rates.RSD = rsd;
  return Response.json(
    { base: "EUR", date: api?.date ?? null, rates },
    { headers: { "Cache-Control": "public, s-maxage=21600, stale-while-revalidate=86400" } },
  );
}
