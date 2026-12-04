import { l, type L10n, type Locale } from "./i18n";

/**
 * While `true`, every page is marked noindex and robots.txt blocks crawlers.
 * Real hotel photos are in place; flip to `false` once the remaining content
 * (e-mail, room sizes, offers) is confirmed and the site goes live on bali.rs.
 */
export const PLACEHOLDER_MODE = true;

export const site = {
  name: "Bali Colosseum Hotel",
  shortName: "Bali Colosseum",
  url: "https://bali.rs",
  stars: 4,
  rooms: 37,
  phone: "+381 11 4088 510",
  phoneHref: "tel:+381114088510",
  email: "balicolosseum.hotel@gmail.com",
  /** Mobile numbers — both reachable on WhatsApp, Viber and Telegram. The first is the main one. */
  mobiles: [
    { display: "+381 66 939 6781", digits: "381669396781" },
    { display: "+381 64 469 1147", digits: "381644691147" },
  ],
  petFriendly: true,
  address: {
    // Official street address — kept in Serbian Latin in every language so it matches GPS/taxi apps.
    street: "Ugrinovački put 22. deo, br. 31",
    district: "Altina, Zemun",
    postalCode: "11080",
    city: l("Beograd", "Belgrade", "Belgrad", "Белград") as L10n,
    country: "RS",
  },
  geo: { lat: 44.85602, lng: 20.35177 },
  checkIn: "13:00",
  checkOut: "11:00",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Bali+Colosseum+Hotel+Ugrinova%C4%8Dki+put+22.+deo+31+Zemun",
  mapsEmbed:
    "https://www.google.com/maps?q=Bali+Colosseum+Hotel,+Ugrinova%C4%8Dki+put+22.+deo+31,+11080+Zemun&output=embed",
  social: {
    // TODO: add real profiles when available.
    instagram: "",
    facebook: "",
  },
};

export const currencies = ["EUR", "RSD", "USD", "GBP", "CHF"] as const;
export type Currency = (typeof currencies)[number];
export const defaultCurrency: Currency = "EUR";

const bookingLang: L10n = { sr: "sr", en: "en-gb", de: "de", ru: "ru" };

export type BookingQuery = {
  checkin?: string; // YYYY-MM-DD
  checkout?: string;
  adults?: number;
  children?: number;
  currency?: Currency;
  lang: Locale;
};

/**
 * Where the "Book" buttons send guests. For now this is the hotel's Booking.com
 * listing with the chosen dates prefilled; swap for a direct booking engine later.
 */
export function bookingUrl({ checkin, checkout, adults = 2, children = 0, currency, lang }: BookingQuery) {
  const url = new URL("https://www.booking.com/hotel/rs/bali-colosseum.html");
  if (checkin) url.searchParams.set("checkin", checkin);
  if (checkout) url.searchParams.set("checkout", checkout);
  url.searchParams.set("group_adults", String(adults));
  url.searchParams.set("group_children", String(children));
  url.searchParams.set("no_rooms", "1");
  url.searchParams.set("lang", bookingLang[lang]);
  if (currency) url.searchParams.set("selected_currency", currency);
  return url.toString();
}

export type Mobile = (typeof site.mobiles)[number];

export const messenger = {
  whatsapp: (m: Mobile, text?: string) =>
    `https://wa.me/${m.digits}${text ? `?text=${encodeURIComponent(text)}` : ""}`,
  viber: (m: Mobile) => `viber://chat?number=%2B${m.digits}`,
  telegram: (m: Mobile) => `https://t.me/+${m.digits}`,
  tel: (m: Mobile) => `tel:+${m.digits}`,
};
