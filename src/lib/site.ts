import type { Locale } from "./i18n";

/**
 * While the site uses temporary placeholder photos (borrowed from the reference
 * site), keep this `true`: every page is marked noindex and robots.txt blocks
 * crawlers. Flip to `false` once the real Bali photos are in place.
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
  // TODO: confirm the real e-mail address with the hotel.
  email: "info@bali.rs",
  address: {
    street: "Ugrinovački put 22. deo, br. 31",
    streetEn: "Ugrinovački put 22. deo, No. 31",
    district: "Altina, Zemun",
    postalCode: "11080",
    city: "Beograd",
    cityEn: "Belgrade",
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

export type BookingQuery = {
  checkin?: string; // YYYY-MM-DD
  checkout?: string;
  adults?: number;
  children?: number;
  lang: Locale;
};

/**
 * Where the "Book" buttons send guests. For now this is the hotel's Booking.com
 * listing with the chosen dates prefilled; swap for a direct booking engine later.
 */
export function bookingUrl({ checkin, checkout, adults = 2, children = 0, lang }: BookingQuery) {
  const url = new URL("https://www.booking.com/hotel/rs/bali-colosseum.html");
  if (checkin) url.searchParams.set("checkin", checkin);
  if (checkout) url.searchParams.set("checkout", checkout);
  url.searchParams.set("group_adults", String(adults));
  url.searchParams.set("group_children", String(children));
  url.searchParams.set("no_rooms", "1");
  url.searchParams.set("lang", lang === "sr" ? "sr" : "en-gb");
  return url.toString();
}
