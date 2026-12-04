import { l, type L10n } from "@/lib/i18n";
import { photos, type Photo } from "@/lib/images";
import { photo } from "./room-photos";
import { getRoom } from "./rooms";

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
      "Dve noći posvećene odmoru: neograničen pristup bazenima i sauni, opuštajuća masaža i bogat doručak svakog jutra.",
      "Two nights devoted to rest: unlimited access to the pools and sauna, a relaxing massage and a generous breakfast each morning.",
      "Zwei Nächte ganz im Zeichen der Erholung: unbegrenzter Zugang zu Pools und Sauna, eine entspannende Massage und jeden Morgen ein reichhaltiges Frühstück.",
      "Две ночи, посвящённые отдыху: неограниченный доступ к бассейнам и сауне, расслабляющий массаж и сытный завтрак каждое утро.",
    ),
    includes: items(
      ["Dva noćenja sa doručkom", "Neograničen pristup bazenima, sauni i đakuziju", "Masaža u trajanju od 30 minuta po osobi", "Kasna odjava do 13:00, prema raspoloživosti"],
      ["Two nights with breakfast", "Unlimited access to the pools, sauna and jacuzzi", "A 30-minute massage per person", "Late check-out until 1 pm, subject to availability"],
      ["Zwei Übernachtungen mit Frühstück", "Unbegrenzter Zugang zu Pools, Sauna und Whirlpool", "30 Minuten Massage pro Person", "Später Check-out bis 13:00 Uhr, nach Verfügbarkeit"],
      ["Две ночи с завтраком", "Неограниченный доступ к бассейнам, сауне и джакузи", "Массаж 30 минут для каждого гостя", "Поздний выезд до 13:00 при наличии возможности"],
    ),
    photo: photos.poolLoungers,
  },
  {
    id: "romantic-escape",
    title: l("Romantični vikend", "Romantic weekend", "Romantisches Wochenende", "Романтические выходные"),
    text: l(
      "Apartman sa sopstvenom saunom i đakuzijem, penušavo vino po dolasku i večera za dvoje. Za godišnjicu ili trenutak samo za Vas dvoje.",
      "A suite with its own sauna and jacuzzi, sparkling wine on arrival and dinner for two. For an anniversary, or simply a moment for the two of you.",
      "Eine Suite mit eigener Sauna und Whirlpool, Sekt zur Begrüßung und ein Abendessen zu zweit. Für einen Jahrestag oder einfach einen Moment nur für Sie beide.",
      "Люкс с собственной сауной и джакузи, игристое вино по прибытии и ужин на двоих. Для годовщины или просто момента только для вас двоих.",
    ),
    includes: items(
      ["Noćenje u apartmanu sa saunom i đakuzijem", "Penušavo vino i sveže voće u apartmanu", "Večera za dvoje u restoranu", "Kasna odjava, prema raspoloživosti"],
      ["A night in the suite with sauna and jacuzzi", "Sparkling wine and fresh fruit in the suite", "Dinner for two in the restaurant", "Late check-out, subject to availability"],
      ["Eine Nacht in der Suite mit Sauna und Whirlpool", "Sekt und frisches Obst in der Suite", "Abendessen zu zweit im Restaurant", "Später Check-out, nach Verfügbarkeit"],
      ["Ночь в люксе с сауной и джакузи", "Игристое вино и свежие фрукты в номере", "Ужин на двоих в ресторане", "Поздний выезд при наличии возможности"],
    ),
    photo: photo("03", "057", getRoom("presidential-suite")!.name),
  },
  {
    id: "spa-day",
    title: l("Dnevni spa", "Spa day pass", "Spa-Tageskarte", "Дневной спа"),
    text: l(
      "Wellness centar otvoren je i za goste koji ne borave u hotelu. Provedite dan uz bazene, saunu i đakuzi, uz kućni ogrtač i peškire koji Vas čekaju.",
      "The wellness centre also welcomes guests who are not staying at the hotel. Spend the day by the pools, sauna and jacuzzi, with a bathrobe and towels awaiting you.",
      "Der Wellnessbereich empfängt auch Gäste, die nicht im Hotel übernachten. Verbringen Sie den Tag an Pools, Sauna und Whirlpool, Bademantel und Handtücher liegen für Sie bereit.",
      "Велнес-центр открыт и для гостей, не проживающих в отеле. Проведите день у бассейнов, в сауне и джакузи, халат и полотенца уже ждут Вас.",
    ),
    includes: items(
      ["Pristup bazenima, sauni i đakuziju", "Kućni ogrtač, peškiri i papuče", "Osvežavajući napitak", "Masaža po želji, uz rezervaciju"],
      ["Access to the pools, sauna and jacuzzi", "Bathrobe, towels and slippers", "A refreshing drink", "Massage on request, by reservation"],
      ["Zugang zu Pools, Sauna und Whirlpool", "Bademantel, Handtücher und Hausschuhe", "Ein Erfrischungsgetränk", "Massage auf Wunsch, nach Reservierung"],
      ["Доступ к бассейнам, сауне и джакузи", "Халат, полотенца и тапочки", "Освежающий напиток", "Массаж по желанию, по записи"],
    ),
    photo: photos.pool,
  },
  {
    id: "family",
    title: l("Porodični odmor", "Family break", "Familienurlaub", "Семейный отдых"),
    text: l(
      "Prostrane porodične sobe i bazeni koje će deca obožavati. Deca do pet godina borave besplatno.",
      "Spacious family rooms and pools the children will adore. Children up to five years of age stay free of charge.",
      "Geräumige Familienzimmer und Pools, die Kinder lieben werden. Kinder bis fünf Jahre übernachten kostenfrei.",
      "Просторные семейные номера и бассейны, которые дети обязательно полюбят. Дети до пяти лет размещаются бесплатно.",
    ),
    includes: items(
      ["Četvorokrevetna soba za celu porodicu", "Deca do pet godina besplatno", "Pristup bazenima za celu porodicu", "Besplatan bežični internet"],
      ["A quadruple room for the whole family", "Children up to five years stay free", "Pool access for the whole family", "Complimentary Wi-Fi"],
      ["Vierbettzimmer für die ganze Familie", "Kinder bis fünf Jahre kostenfrei", "Poolzugang für die ganze Familie", "Kostenfreies WLAN"],
      ["Четырёхместный номер для всей семьи", "Дети до пяти лет бесплатно", "Доступ к бассейнам для всей семьи", "Бесплатный Wi-Fi"],
    ),
    photo: getRoom("quadruple")!.photos[0],
  },
  {
    id: "business",
    title: l("Poslovni boravak", "Business stay", "Geschäftsaufenthalt", "Деловая поездка"),
    text: l(
      "Petnaest minuta od aerodroma, Beogradskog sajma i EXPO 2027. Mirna soba, pouzdan internet i wellness na kraju radnog dana.",
      "Fifteen minutes from the airport, the Belgrade Fair and EXPO 2027. A quiet room, reliable internet and wellness at the end of the working day.",
      "Fünfzehn Minuten vom Flughafen, der Belgrader Messe und der EXPO 2027. Ein ruhiges Zimmer, zuverlässiges Internet und Wellness am Ende des Arbeitstages.",
      "Пятнадцать минут до аэропорта, Белградской ярмарки и EXPO 2027. Тихий номер, надёжный интернет и велнес в конце рабочего дня.",
    ),
    includes: items(
      ["Transfer sa aerodroma, uz doplatu", "Raniji doručak na zahtev", "Besplatan bežični internet", "Pristup bazenima i sauni"],
      ["Airport transfer, for a surcharge", "Early breakfast on request", "Complimentary Wi-Fi", "Access to the pools and sauna"],
      ["Flughafentransfer gegen Aufpreis", "Frühes Frühstück auf Wunsch", "Kostenfreies WLAN", "Zugang zu Pools und Sauna"],
      ["Трансфер из аэропорта за доплату", "Ранний завтрак по запросу", "Бесплатный Wi-Fi", "Доступ к бассейнам и сауне"],
    ),
    photo: getRoom("standard-double")!.photos[0],
  },
];

export const getOffer = (id: string) => {
  const offer = offers.find((o) => o.id === id);
  if (!offer) throw new Error(`offer ${id} not found`);
  return offer;
};
