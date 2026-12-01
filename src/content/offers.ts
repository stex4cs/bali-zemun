import { l, type L10n } from "@/lib/i18n";
import { photos, type Photo } from "@/lib/images";

export type Offer = {
  id: string;
  title: L10n;
  text: L10n;
  includes: L10n<string[]>;
  photo: Photo;
};

const items = (sr: string[], en: string[], de: string[], ru: string[]): L10n<string[]> => ({ sr, en, de, ru });

/**
 * Draft packages — TODO: confirm contents and pricing with the hotel.
 * No prices are shown; every offer leads to an enquiry or booking.
 */
export const offers: Offer[] = [
  {
    id: "wellness-weekend",
    title: l("Wellness vikend", "Wellness weekend", "Wellness-Wochenende", "Велнес-выходные"),
    text: l(
      "Dve noći, bazen i sauna koliko god hoćete, masaža i dobar doručak. Vratićete se kući odmorni.",
      "Two nights, as much pool and sauna as you like, a massage and a good breakfast. You'll go home properly rested.",
      "Zwei Nächte, Pool und Sauna so viel Sie wollen, eine Massage und ein gutes Frühstück. Sie fahren erholt nach Hause.",
      "Две ночи, бассейн и сауна сколько душе угодно, массаж и хороший завтрак. Домой вернётесь отдохнувшими.",
    ),
    includes: items(
      ["2 noćenja sa doručkom", "Bazen, sauna i đakuzi bez ograničenja", "Masaža od 30 minuta za svakog", "Kasnija odjava, do 13h (ako ima mesta)"],
      ["2 nights with breakfast", "Unlimited pool, sauna and jacuzzi", "30-minute massage each", "Late check-out until 1 pm (if available)"],
      ["2 Nächte mit Frühstück", "Pool, Sauna und Whirlpool ohne Limit", "30 Minuten Massage pro Person", "Später Check-out bis 13 Uhr (wenn frei)"],
      ["2 ночи с завтраком", "Бассейн, сауна и джакузи без ограничений", "Массаж 30 минут каждому", "Поздний выезд до 13:00 (если есть возможность)"],
    ),
    photo: photos.robe,
  },
  {
    id: "romantic-escape",
    title: l("Romantični vikend", "Romantic weekend", "Romantisches Wochenende", "Романтические выходные"),
    text: l(
      "Apartman, spa samo za vas dvoje, penušavo vino kad stignete i večera. Za godišnjicu ili samo onako, jer zaslužujete.",
      "A suite, the spa just for the two of you, bubbly when you arrive and dinner. For an anniversary, or just because.",
      "Eine Suite, das Spa nur für Sie zwei, Sekt zur Begrüßung und ein Abendessen. Zum Jahrestag oder einfach so.",
      "Люкс, спа только для вас двоих, игристое по приезде и ужин. На годовщину или просто так, без повода.",
    ),
    includes: items(
      ["Noćenje u apartmanu sa spa pristupom", "Spa samo za vas dvoje", "Penušavo vino i voće u sobi", "Večera za dvoje"],
      ["A night in a suite with spa access", "The spa just for the two of you", "Bubbly and fruit in the room", "Dinner for two"],
      ["Eine Nacht in der Suite mit Spa-Zugang", "Das Spa nur für Sie zwei", "Sekt und Obst im Zimmer", "Abendessen für zwei"],
      ["Ночь в люксе с доступом в спа", "Спа только для вас двоих", "Игристое и фрукты в номере", "Ужин на двоих"],
    ),
    photo: photos.suiteLife,
  },
  {
    id: "spa-day",
    title: l("Dan na bazenu", "Spa day pass", "Ein Tag im Spa", "День в спа"),
    text: l(
      "Ne spavate kod nas? Nema veze, dođite na jedan dan. Bazen, sauna i đakuzi, a bademantil i peškir vas čekaju.",
      "Not staying with us? No problem, come for the day. Pool, sauna and jacuzzi, with a bathrobe and towel waiting for you.",
      "Sie übernachten nicht bei uns? Kein Problem, kommen Sie für einen Tag. Pool, Sauna und Whirlpool, Bademantel und Handtuch liegen bereit.",
      "Не живёте у нас? Не беда, приходите на день. Бассейн, сауна и джакузи, а халат и полотенце уже ждут.",
    ),
    includes: items(
      ["Bazen, sauna i đakuzi", "Bademantil, peškiri i papuče", "Nešto za osveženje", "Masaža po želji, uz rezervaciju"],
      ["Pool, sauna and jacuzzi", "Bathrobe, towels and slippers", "A refreshing drink", "Massage if you like, by reservation"],
      ["Pool, Sauna und Whirlpool", "Bademantel, Handtücher und Hausschuhe", "Ein Erfrischungsgetränk", "Massage auf Wunsch, mit Termin"],
      ["Бассейн, сауна и джакузи", "Халат, полотенца и тапочки", "Освежающий напиток", "Массаж по желанию, по записи"],
    ),
    photo: photos.relax,
  },
  {
    id: "family",
    title: l("Porodični odmor", "Family break", "Familienurlaub", "Семейный отдых"),
    text: l(
      "Velika soba za celu porodicu, bazen koji deca obožavaju i besplatan parking. Mališani do 5 godina ne plaćaju.",
      "A big room for the whole family, a pool the kids won't want to leave and free parking. Little ones under 5 stay free.",
      "Ein großes Zimmer für die ganze Familie, ein Pool, aus dem die Kinder nicht mehr raus wollen, und kostenloses Parken. Kinder unter 5 zahlen nichts.",
      "Большой номер для всей семьи, бассейн, из которого детей не вытащишь, и бесплатная парковка. Малыши до 5 лет бесплатно.",
    ),
    includes: items(
      ["Četvorokrevetna soba do 45 m²", "Deca do 5 godina besplatno", "Bazen za celu porodicu", "Besplatan parking"],
      ["Family room up to 45 m²", "Kids under 5 stay free", "Pool for the whole family", "Free parking"],
      ["Familienzimmer bis 45 m²", "Kinder unter 5 kostenlos", "Pool für die ganze Familie", "Kostenloses Parken"],
      ["Семейный номер до 45 м²", "Дети до 5 лет бесплатно", "Бассейн для всей семьи", "Бесплатная парковка"],
    ),
    photo: photos.family,
  },
  {
    id: "business",
    title: l("Poslovni boravak", "Business stay", "Geschäftsreise", "Деловая поездка"),
    text: l(
      "Do aerodroma i Sajma ste za petnaestak minuta. Wi-Fi je brz, soba mirna, a posle sastanaka vas čeka sauna.",
      "The airport and the Fair are about fifteen minutes away. Fast Wi-Fi, a quiet room, and a sauna after your meetings.",
      "Flughafen und Messe sind rund 15 Minuten entfernt. Schnelles WLAN, ein ruhiges Zimmer und nach den Terminen die Sauna.",
      "До аэропорта и ярмарки около пятнадцати минут. Быстрый Wi-Fi, тихий номер, а после встреч сауна.",
    ),
    includes: items(
      ["Prevoz sa aerodroma (uz doplatu)", "Raniji doručak ako vam treba", "Besplatan parking i Wi-Fi", "Bazen i sauna"],
      ["Airport pick-up (extra charge)", "Early breakfast if you need it", "Free parking and Wi-Fi", "Pool and sauna"],
      ["Flughafentransfer (gegen Aufpreis)", "Frühes Frühstück, wenn nötig", "Kostenlos Parken und WLAN", "Pool und Sauna"],
      ["Трансфер из аэропорта (за доплату)", "Ранний завтрак, если нужно", "Бесплатные парковка и Wi-Fi", "Бассейн и сауна"],
    ),
    photo: photos.business,
  },
];
