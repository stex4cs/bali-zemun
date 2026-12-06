import { faq } from "@/content/faq";
import { meta, pages } from "@/content/copy";
import { fromPrice, rooms, type Room } from "@/content/rooms";
import { distances } from "@/content/location";
import { htmlLang, type Locale } from "./i18n";
import { photos } from "./images";
import { href, type RouteKey } from "./routes";
import { site } from "./site";

/*
 * schema.org structured data (JSON-LD). Search engines use it for rich results and
 * AI assistants use it as a reliable, machine-readable summary of the hotel.
 */

export const HOTEL_ID = `${site.url}/#hotel`;
const abs = (path: string) => (path.startsWith("http") ? path : site.url + path);

const amenities = [
  "Indoor swimming pool (3 indoor pools)",
  "Sauna (26 saunas)",
  "Private hot tub / jacuzzi",
  "Spa & wellness centre",
  "Massage",
  "Couples massage",
  "Lymphatic drainage",
  "Pressotherapy",
  "Maderotherapy",
  "Facial treatments",
  "Laser hair removal",
  "Fitness centre",
  "Boxing ring",
  "Restaurant",
  "Bar",
  "Room service",
  "Free Wi-Fi",
  "Air conditioning",
  "24-hour front desk",
  "Pets allowed",
  "Day spa for non-resident guests",
];

const address = (lang: Locale) => ({
  "@type": "PostalAddress",
  streetAddress: site.address.street,
  addressLocality: lang === "sr" ? "Beograd" : site.address.city[lang],
  addressRegion: "Zemun",
  postalCode: site.address.postalCode,
  addressCountry: site.address.country,
});

const priceRange = () => {
  const min = Math.min(...rooms.map(fromPrice).filter((p): p is number => p !== null));
  const max = Math.max(...rooms.flatMap((r) => r.prices.map((p) => p.breakfast)));
  return `€${min} – €${max}`;
};

export function hotelSchema(lang: Locale) {
  return {
    "@type": "Hotel",
    "@id": HOTEL_ID,
    name: site.name,
    alternateName: [site.shortName, "Hotel Bali Colosseum", "Bali Colosseum Zemun", "Hotel Bali Zemun"],
    description: meta.homeDescription[lang],
    slogan: meta.siteTitle[lang],
    url: site.url + href(lang, "home"),
    telephone: site.mobiles[0].display,
    email: site.email,
    contactPoint: site.mobiles.map((m) => ({
      "@type": "ContactPoint",
      telephone: m.display,
      contactType: "reservations",
      availableLanguage: ["Serbian", "English", "German", "Russian"],
    })),
    address: address(lang),
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    hasMap: site.mapsUrl,
    checkinTime: site.checkIn,
    checkoutTime: site.checkOut,
    petsAllowed: site.petFriendly,
    priceRange: priceRange(),
    currenciesAccepted: "EUR, RSD",
    availableLanguage: ["sr", "en", "de", "ru"],
    knowsLanguage: ["sr", "en", "de", "ru"],
    image: [photos.facade, photos.lobby, photos.pool, photos.restaurant, photos.massageCouple].map((p) => abs(p.src)),
    logo: `${site.url}/icon.svg`,
    amenityFeature: amenities.map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
    containsPlace: rooms.map((r) => ({ "@id": roomId(r) })),
    makesOffer: rooms.flatMap((r) => roomOffers(r, lang)),
    areaServed: { "@type": "City", name: "Belgrade" },
    // Nearby landmarks help assistants answer "hotels near the airport / EXPO 2027".
    containedInPlace: { "@type": "Place", name: "Zemun, Belgrade, Serbia" },
    keywords: [
      "wellness hotel Belgrade",
      "spa hotel Belgrade",
      "hotel with indoor pool Belgrade",
      "hotel Zemun",
      "hotel near Belgrade airport",
      "hotel near EXPO 2027",
      "suite with private pool Belgrade",
      ...distances.map((d) => `near ${d.place.en}`),
    ].join(", "),
  };
}

const roomId = (r: Room) => `${site.url}${href("en", "rooms", r.slug)}#room`;

function roomOffers(r: Room, lang: Locale) {
  return r.prices.flatMap((p) => {
    const base = {
      "@type": "Offer",
      itemOffered: { "@id": roomId(r) },
      priceCurrency: "EUR",
      url: site.url + href(lang, "rooms", r.slug),
      availability: "https://schema.org/InStock",
      eligibleQuantity: { "@type": "QuantitativeValue", value: p.guests, unitText: "guests" },
    };
    const offer = (price: number, breakfast: boolean) => ({
      ...base,
      name: `${r.name[lang]} · ${p.guests} × · ${breakfast ? "breakfast included" : "room only"}`,
      price,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price,
        priceCurrency: "EUR",
        unitCode: "DAY",
        unitText: "per night",
      },
    });
    return p.noBreakfast ? [offer(p.breakfast, true), offer(p.noBreakfast, false)] : [offer(p.breakfast, true)];
  });
}

export function roomSchema(r: Room, lang: Locale) {
  const type = r.category === "suite" ? "Suite" : "HotelRoom";
  return {
    "@type": type,
    "@id": roomId(r),
    name: r.name[lang],
    description: `${r.short[lang]} ${r.description[lang]}`,
    url: site.url + href(lang, "rooms", r.slug),
    image: r.photos.slice(0, 6).map((p) => abs(p.src)),
    occupancy: { "@type": "QuantitativeValue", minValue: 1, maxValue: r.guests },
    bed: r.beds[lang],
    amenityFeature: r.highlights[lang].map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
    petsAllowed: site.petFriendly,
    containedInPlace: { "@id": HOTEL_ID },
    offers: roomOffers(r, lang),
  };
}

export function faqSchema(lang: Locale) {
  return {
    "@type": "FAQPage",
    "@id": `${site.url}${href(lang, "home")}#faq`,
    inLanguage: htmlLang[lang],
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q[lang],
      acceptedAnswer: { "@type": "Answer", text: f.a[lang] },
    })),
  };
}

export function websiteSchema(lang: Locale) {
  return {
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    url: site.url,
    inLanguage: htmlLang[lang],
    publisher: { "@id": HOTEL_ID },
  };
}

const pageTitle: Partial<Record<RouteKey, Record<Locale, string>>> = {
  rooms: pages.rooms.title,
  wellness: pages.wellness.title,
  dining: pages.dining.title,
  events: pages.events.title,
  offers: pages.offers.title,
  gallery: pages.gallery.title,
  contact: pages.contact.title,
};

/** Breadcrumbs: Home › section (› sub-page). */
export function breadcrumbSchema(lang: Locale, route: RouteKey, sub?: { slug: string; name: string }) {
  const items = [
    { name: site.shortName, url: site.url + href(lang, "home") },
    { name: pageTitle[route]?.[lang] ?? route, url: site.url + href(lang, route) },
    ...(sub ? [{ name: sub.name, url: site.url + href(lang, route, sub.slug) }] : []),
  ];
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: it.url })),
  };
}

/** Serialises one or more schema nodes as a single JSON-LD graph. */
export const jsonLd = (...nodes: object[]) =>
  JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }).replace(/</g, "\\u003c");
