import { l, locales, type Locale } from "@/lib/i18n";
import { routeKeys, slugs } from "@/lib/routes";
import { messenger, site } from "@/lib/site";
import { ui } from "./copy";
import { getRoom } from "./rooms";

/**
 * Pre-filled WhatsApp messages, tailored to what the guest is looking at.
 * Messages that ask for details end with ": " so the guest only types the dates.
 */
const templates = {
  room: l(
    "Poštovani, zanima me smeštaj u hotelu Bali Colosseum — {name}. Molim Vas za informaciju o raspoloživosti i ceni za sledeće datume: ",
    "Hello, I would like to enquire about the {name} at Bali Colosseum Hotel. Could you please let me know the availability and rate for the following dates: ",
    "Guten Tag, ich interessiere mich für einen Aufenthalt im Bali Colosseum Hotel – {name}. Bitte teilen Sie mir Verfügbarkeit und Preis für folgende Daten mit: ",
    "Здравствуйте, меня интересует проживание в отеле Bali Colosseum — {name}. Подскажите, пожалуйста, наличие и стоимость на следующие даты: ",
  ),
  offer: l(
    "Poštovani, zanima me ponuda „{name}“ hotela Bali Colosseum. Molim Vas za više informacija i raspoloživost za sledeće datume: ",
    "Hello, I am interested in the “{name}” offer at Bali Colosseum Hotel. Could you please send me more details and the availability for the following dates: ",
    "Guten Tag, ich interessiere mich für das Angebot „{name}“ im Bali Colosseum Hotel. Bitte senden Sie mir nähere Informationen und die Verfügbarkeit für folgende Daten: ",
    "Здравствуйте, меня интересует предложение «{name}» отеля Bali Colosseum. Пришлите, пожалуйста, подробности и наличие на следующие даты: ",
  ),
  massage: l(
    "Poštovani, molim Vas za termin za masažu u wellness centru hotela Bali Colosseum. Željeni tretman, datum i vreme: ",
    "Hello, I would like to book a massage at the Bali Colosseum Hotel wellness centre. Preferred treatment, date and time: ",
    "Guten Tag, ich möchte eine Massage im Wellnessbereich des Bali Colosseum Hotel buchen. Gewünschte Behandlung, Datum und Uhrzeit: ",
    "Здравствуйте, хочу записаться на массаж в велнес-центре отеля Bali Colosseum. Желаемая процедура, дата и время: ",
  ),
  wellness: l(
    "Poštovani, zanima me wellness centar hotela Bali Colosseum (bazeni, saune, masaže). Molim Vas za više informacija.",
    "Hello, I would like to know more about the wellness centre at Bali Colosseum Hotel (pools, saunas, massages).",
    "Guten Tag, ich möchte mehr über den Wellnessbereich des Bali Colosseum Hotel erfahren (Pools, Saunen, Massagen).",
    "Здравствуйте, хочу узнать подробнее о велнес-центре отеля Bali Colosseum (бассейны, сауны, массаж).",
  ),
  dining: l(
    "Poštovani, želim da rezervišem sto u restoranu hotela Bali Colosseum. Datum, vreme i broj osoba: ",
    "Hello, I would like to reserve a table at the Bali Colosseum Hotel restaurant. Date, time and number of guests: ",
    "Guten Tag, ich möchte einen Tisch im Restaurant des Bali Colosseum Hotel reservieren. Datum, Uhrzeit und Personenzahl: ",
    "Здравствуйте, хочу забронировать столик в ресторане отеля Bali Colosseum. Дата, время и количество гостей: ",
  ),
  events: l(
    "Poštovani, zanima me organizacija proslave ili sastanka u hotelu Bali Colosseum. Vrsta događaja, datum i broj gostiju: ",
    "Hello, I would like to enquire about hosting an occasion or a meeting at Bali Colosseum Hotel. Type of event, date and number of guests: ",
    "Guten Tag, ich interessiere mich für die Ausrichtung einer Feier oder eines Meetings im Bali Colosseum Hotel. Art der Veranstaltung, Datum und Gästezahl: ",
    "Здравствуйте, меня интересует проведение торжества или встречи в отеле Bali Colosseum. Формат мероприятия, дата и количество гостей: ",
  ),
};

export type EnquiryKind = keyof typeof templates | "general";

/** A stay request from the booking form: dates and guests, optionally the room. */
export type StayRequest = { checkin: string; checkout: string; adults: number; children: number; room?: string };

const stayTemplate = {
  sr: (r: StayRequest, d: (v: string) => string) =>
    `Poštovani, želim da rezervišem smeštaj u hotelu Bali Colosseum${r.room ? ` — ${r.room}` : ""}. Dolazak: ${d(r.checkin)}, odlazak: ${d(r.checkout)}, odrasli: ${r.adults}${r.children ? `, deca: ${r.children}` : ""}. Molim Vas za potvrdu raspoloživosti i cenu.`,
  en: (r: StayRequest, d: (v: string) => string) =>
    `Hello, I would like to book a stay at Bali Colosseum Hotel${r.room ? ` — ${r.room}` : ""}. Arrival: ${d(r.checkin)}, departure: ${d(r.checkout)}, adults: ${r.adults}${r.children ? `, children: ${r.children}` : ""}. Could you please confirm availability and the rate?`,
  de: (r: StayRequest, d: (v: string) => string) =>
    `Guten Tag, ich möchte einen Aufenthalt im Bali Colosseum Hotel buchen${r.room ? ` – ${r.room}` : ""}. Anreise: ${d(r.checkin)}, Abreise: ${d(r.checkout)}, Erwachsene: ${r.adults}${r.children ? `, Kinder: ${r.children}` : ""}. Bitte bestätigen Sie mir Verfügbarkeit und Preis.`,
  ru: (r: StayRequest, d: (v: string) => string) =>
    `Здравствуйте, хочу забронировать проживание в отеле Bali Colosseum${r.room ? ` — ${r.room}` : ""}. Заезд: ${d(r.checkin)}, выезд: ${d(r.checkout)}, взрослых: ${r.adults}${r.children ? `, детей: ${r.children}` : ""}. Подтвердите, пожалуйста, наличие и стоимость.`,
} satisfies Record<Locale, (r: StayRequest, d: (v: string) => string) => string>;

/** YYYY-MM-DD → DD.MM.YYYY. */
const dmy = (v: string) => (v ? v.split("-").reverse().join(".") : "—");

/**
 * Every reservation goes through WhatsApp (no third-party booking sites):
 * the booking form opens a chat with the main mobile, dates and guests filled in.
 */
export const stayLink = (lang: Locale, r: StayRequest) => messenger.whatsapp(site.mobiles[0], stayTemplate[lang](r, dmy));

export function enquiryText(lang: Locale, kind: EnquiryKind = "general", name?: string): string {
  if (kind === "general") return ui.whatsappGreeting[lang];
  return templates[kind][lang].replace("{name}", name ?? "");
}

/** WhatsApp link to the hotel's main mobile with a tailored message. */
export const enquiryLink = (lang: Locale, kind: EnquiryKind = "general", name?: string) =>
  messenger.whatsapp(site.mobiles[0], enquiryText(lang, kind, name));

/** The message that fits the page at `pathname` (used by the header and the sticky phone bar). */
export function enquiryForPath(pathname: string, lang: Locale): string {
  // Accepts public paths (/sobe/…, /en/rooms/…) and internal ones (/sr/rooms/…),
  // since usePathname() can return either while prerendering.
  const segments = pathname.split("/").filter(Boolean);
  if ((locales as readonly string[]).includes(segments[0])) segments.shift();
  const [first, sub] = segments;
  const key = first ? routeKeys.find((k) => k !== "home" && (slugs[k][lang] === first || slugs[k].en === first)) : "home";
  if (key === "rooms" && sub) {
    const room = getRoom(sub);
    if (room) return enquiryText(lang, "room", room.name[lang]);
  }
  if (key === "wellness") return enquiryText(lang, "wellness");
  if (key === "dining") return enquiryText(lang, "dining");
  if (key === "events") return enquiryText(lang, "events");
  return enquiryText(lang);
}
