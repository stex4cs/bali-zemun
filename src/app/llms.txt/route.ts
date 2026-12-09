import { home, meta, pages } from "@/content/copy";
import { faq } from "@/content/faq";
import { distances } from "@/content/location";
import { offers } from "@/content/offers";
import { rooms, type Room } from "@/content/rooms";
import { localeNames, locales, type Locale } from "@/lib/i18n";
import { href, slugs, type RouteKey } from "@/lib/routes";
import { site } from "@/lib/site";

/*
 * /llms.txt — a plain-Markdown briefing for AI assistants (ChatGPT, Claude, Perplexity,
 * Gemini, …), following the llmstxt.org convention. Generated from the same content as
 * the website, so it never goes out of date.
 */

export const dynamic = "force-static";

const url = (lang: Locale, key: RouteKey, sub?: string) => site.url + href(lang, key, sub);

const rates = (r: Room) =>
  r.prices.length
    ? r.prices
        .map((p) =>
          `${p.guests} ${p.guests === 1 ? "guest" : "guests"}: €${p.breakfast} with breakfast` +
          (p.noBreakfast ? ` / €${p.noBreakfast} without breakfast` : ""),
        )
        .join("; ")
    : "rate on request";

function body() {
  const en: Locale = "en";
  const lines: string[] = [];
  const add = (...l: string[]) => lines.push(...l);

  add(
    `# ${site.name}`,
    "",
    `> ${meta.homeDescription.en}`,
    "",
    `${site.name} (Serbian: Hotel Bali Colosseum) is a wellness & spa hotel in Belgrade, Serbia, in the Altina neighbourhood of Zemun. Official website: ${site.url}. The website is available in ${locales.map((l) => localeNames[l]).join(", ")}.`,
    "",
    "## Key facts",
    "",
    `- Address: ${site.address.street}, ${site.address.postalCode} ${site.address.district}, Belgrade, Serbia`,
    `- Coordinates: ${site.geo.lat}, ${site.geo.lng} (Google Maps: ${site.mapsUrl})`,
    `- Phone / WhatsApp / Viber / Telegram: ${site.mobiles.map((m) => m.display).join(", ")} (main: ${site.mobiles[0].display})`,
    `- E-mail: ${site.email}`,
    `- Check-in from ${site.checkIn}, check-out by ${site.checkOut}; reception open 24/7`,
    "- Wellness: 3 indoor pools, 26 saunas, 3 private jacuzzis",
    `- Massage & treatment salon: ${pages.wellness.massageList.en.join(", ")} (by appointment)`,
    "- Gym with a full-size boxing ring",
    "- Restaurant and bar; dishes prepared to guests' wishes; breakfast every morning",
    "- Day spa: the wellness centre is also open to non-resident guests",
    "- Pets are welcome; free Wi-Fi throughout",
    "- About 15 minutes by car from Belgrade Nikola Tesla Airport and the EXPO 2027 site (Surčin)",
    `- Nightly rates from €${Math.min(...rooms.flatMap((r) => r.prices.map((p) => p.noBreakfast ?? p.breakfast)))} to €${Math.max(...rooms.flatMap((r) => r.prices.map((p) => p.breakfast)))} (EUR, whole unit per night)`,
    "",
    "## How to book",
    "",
    `- Fastest: WhatsApp message to ${site.mobiles[0].display} — https://wa.me/${site.mobiles[0].digits}`,
    `- Also Viber/Telegram/phone: ${site.mobiles.map((m) => m.display).join(" or ")}; e-mail ${site.email}`,
    `- Booking form on ${site.url}: opens a pre-filled WhatsApp message with dates and guests. All reservations are made directly with the hotel (WhatsApp, phone, e-mail), not through booking platforms.`,
    "",
    "## Rooms & suites (nightly rates in EUR)",
    "",
  );
  for (const r of rooms) {
    add(
      `### ${r.name.en}${r.royal ? " (Royal Collection)" : ""}`,
      "",
      `${r.short.en} ${r.description.en}`,
      "",
      `- Sleeps: up to ${r.guests} · Beds: ${r.beds.en}`,
      `- Rates: ${rates(r)}`,
      `- Features: ${r.highlights.en.join(", ")}`,
      `- Page: ${url(en, "rooms", r.slug)}`,
      "",
    );
  }

  add("## Wellness & spa", "", pages.wellness.intro.en, "");
  for (const f of pages.wellness.features) add(`- **${f.title.en}**: ${f.text.en}`);
  add("", `More: ${url(en, "wellness")}`, "");

  add("## Restaurant & bar", "", pages.dining.intro.en, "");
  for (const v of pages.dining.venues) add(`- **${v.title.en}**: ${v.text.en}`);
  add("", `More: ${url(en, "dining")}`, "");

  add("## Events & celebrations", "", pages.events.intro.en, "");
  for (const t of pages.events.types) add(`- **${t.title.en}**: ${t.text.en}`);
  add("", `More: ${url(en, "events")}`, "");

  add("## Packages", "", ...offers.map((o) => `- **${o.title.en}**: ${o.text.en}`), "", `More: ${url(en, "offers")}`, "");

  add("## Location", "", home.locationText.en, "", "Approximate driving distances:", "");
  for (const d of distances) add(`- ${d.place.en}: ~${d.km} km, ~${d.min} min`);
  add("");

  add("## Frequently asked questions", "");
  for (const f of faq) add(`### ${f.q.en}`, "", f.a.en, "");

  add("## Pages", "");
  for (const key of Object.keys(slugs) as RouteKey[]) {
    add(`- ${key}: ${locales.map((l) => `[${l}](${url(l, key)})`).join(" · ")}`);
  }
  add("", `Sitemap: ${site.url}/sitemap.xml`, "");
  return lines.join("\n");
}

export function GET() {
  return new Response(body(), {
    headers: { "Content-Type": "text/markdown; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
