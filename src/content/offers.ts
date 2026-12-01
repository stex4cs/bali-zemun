import type { L10n } from "@/lib/i18n";
import { photos, type Photo } from "@/lib/images";

export type Offer = {
  id: string;
  title: L10n;
  text: L10n;
  includes: L10n<string[]>;
  photo: Photo;
};

/**
 * Draft packages — TODO: confirm contents and pricing with the hotel.
 * No prices are shown; every offer leads to an enquiry or booking.
 */
export const offers: Offer[] = [
  {
    id: "wellness-weekend",
    title: { sr: "Wellness vikend", en: "Wellness Weekend" },
    text: {
      sr: "Dve noći mira u Zemunu: bazen, sauna i đakuzi bez ograničenja, uz masažu za opuštanje i bogat doručak.",
      en: "Two nights of calm in Zemun: unlimited pool, sauna and jacuzzi, a relaxing massage and a generous breakfast.",
    },
    includes: {
      sr: ["2 noćenja sa doručkom", "Neograničen pristup spa zoni", "Masaža od 30 minuta po osobi", "Kasni odjavak do 13h (po dostupnosti)"],
      en: ["2 nights with breakfast", "Unlimited spa access", "30-minute massage per person", "Late check-out until 1 pm (subject to availability)"],
    },
    photo: photos.robe,
  },
  {
    id: "romantic-escape",
    title: { sr: "Romantični beg", en: "Romantic Escape" },
    text: {
      sr: "Apartman sa privatnim spa pristupom, penušavo vino po dolasku i večera za dvoje. Za godišnjice, proslave i trenutke koji se pamte.",
      en: "A suite with private spa access, sparkling wine on arrival and dinner for two. For anniversaries, celebrations and moments to remember.",
    },
    includes: {
      sr: ["Noćenje u apartmanu sa spa pristupom", "Privatni termin u spa zoni", "Penušavo vino i voće u sobi", "Večera za dvoje"],
      en: ["Night in a suite with spa access", "Private spa session", "Sparkling wine and fruit in the room", "Dinner for two"],
    },
    photo: photos.suiteLife,
  },
  {
    id: "spa-day",
    title: { sr: "Dnevni spa", en: "Spa Day Pass" },
    text: {
      sr: "Niste u hotelu? Dođite na jedan dan: grejani bazen, sauna i đakuzi, bademantil i peškiri su spremni za vas.",
      en: "Not staying with us? Come for the day: heated pool, sauna and jacuzzi, with bathrobe and towels ready for you.",
    },
    includes: {
      sr: ["Pristup bazenu, sauni i đakuziju", "Bademantil, peškiri i papuče", "Osvežavajući napitak", "Masaže uz rezervaciju"],
      en: ["Pool, sauna and jacuzzi access", "Bathrobe, towels and slippers", "Refreshing drink", "Massages by reservation"],
    },
    photo: photos.relax,
  },
  {
    id: "family",
    title: { sr: "Porodični odmor", en: "Family Stay" },
    text: {
      sr: "Prostrane četvorokrevetne sobe, bazen koji deca obožavaju i besplatan parking. Deca do 5 godina borave besplatno.",
      en: "Spacious quadruple rooms, a pool the kids will love and free parking. Children up to 5 stay free.",
    },
    includes: {
      sr: ["Četvorokrevetna soba do 45 m²", "Deca do 5 godina besplatno", "Pristup bazenu", "Besplatan parking"],
      en: ["Quadruple room up to 45 m²", "Children up to 5 stay free", "Pool access", "Free parking"],
    },
    photo: photos.family,
  },
  {
    id: "business",
    title: { sr: "Poslovni boravak", en: "Business Stay" },
    text: {
      sr: "Petnaestak minuta do aerodroma i Beogradskog sajma, brz Wi-Fi, mirna soba i sauna posle dugog dana.",
      en: "Around fifteen minutes to the airport and Belgrade Fair, fast Wi-Fi, a quiet room and a sauna after a long day.",
    },
    includes: {
      sr: ["Aerodromski transfer (uz doplatu)", "Rani doručak na zahtev", "Besplatan parking i Wi-Fi", "Pristup spa zoni"],
      en: ["Airport transfer (surcharge)", "Early breakfast on request", "Free parking and Wi-Fi", "Spa access"],
    },
    photo: photos.business,
  },
];
