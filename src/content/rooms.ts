import { l, locales, type L10n } from "@/lib/i18n";
import type { Photo } from "@/lib/images";
import { getInterior } from "./interiors";

const photosOf = (id: string) => getInterior(id).photos.slice(0, 3);

const amenity = {
  ac: l("Klima uređaj", "Air conditioning", "Klimaanlage", "Кондиционер"),
  tv: l("TV ravnog ekrana", "Flat-screen TV", "Flachbild-TV", "Телевизор с плоским экраном"),
  minibar: l("Mini-bar", "Minibar", "Minibar", "Мини-бар"),
  safe: l("Sef", "In-room safe", "Zimmersafe", "Сейф"),
  desk: l("Radni sto", "Work desk", "Schreibtisch", "Рабочий стол"),
  wifi: l("Besplatan bežični internet", "Complimentary Wi-Fi", "Kostenfreies WLAN", "Бесплатный Wi-Fi"),
  robes: l("Kućni ogrtači i papuče", "Bathrobes & slippers", "Bademäntel & Hausschuhe", "Халаты и тапочки"),
  sofa: l("Sofa na razvlačenje", "Sofa bed", "Schlafsofa", "Диван-кровать"),
  extraToilet: l("Dodatni toalet", "Additional toilet", "Zusätzliches WC", "Дополнительный туалет"),
  cot: l("Krevetac na zahtev", "Cot on request", "Kinderbett auf Anfrage", "Детская кроватка по запросу"),
  king: l("King krevet", "King bed", "Kingsize-Bett", "Кровать king-size"),
  seating: l("Zona za sedenje", "Seating area", "Sitzecke", "Зона отдыха"),
  privateSpa: l("Privatni spa pristup", "Private spa access", "Privater Spa-Zugang", "Приватный доступ в спа"),
  livingRoom: l("Dnevni boravak", "Living room", "Wohnbereich", "Гостиная"),
  lounge: l("Salon", "Lounge", "Salon", "Салон"),
  privateSauna: l("Privatna sauna", "Private sauna", "Private Sauna", "Собственная сауна"),
  saunaIncl: l("Sauna uključena", "Sauna included", "Sauna inklusive", "Сауна включена"),
  roomServiceIncl: l("Usluga u sobi uključena", "Room service included", "Zimmerservice inklusive", "Обслуживание в номере включено"),
  dining: l("Trpezarija", "Dining area", "Essbereich", "Обеденная зона"),
  twoKing: l("2 king kreveta", "2 king beds", "2 Kingsize-Betten", "2 кровати king-size"),
  privatePool: l("Privatni bazen", "Private pool", "Privater Pool", "Собственный бассейн"),
  sauna: l("Sauna", "Sauna", "Sauna", "Сауна"),
  roomService: l("Usluga u sobi", "Room service", "Zimmerservice", "Обслуживание в номере"),
};
type AmenityKey = keyof typeof amenity;

const list = (...keys: AmenityKey[]): L10n<string[]> =>
  Object.fromEntries(locales.map((lang) => [lang, keys.map((k) => amenity[k][lang])])) as L10n<string[]>;

const beds = {
  queen: l("Bračni krevet", "Queen bed", "Queensize-Bett", "Двуспальная кровать"),
  queenSofa: l("Bračni krevet + sofa na razvlačenje", "Queen bed + sofa bed", "Queensize-Bett + Schlafsofa", "Двуспальная кровать + диван-кровать"),
  queensSofa: l("Bračni kreveti + sofa", "Queen beds + sofa bed", "Queensize-Betten + Schlafsofa", "Двуспальные кровати + диван-кровать"),
  kingQueenSofa: l("King + bračni krevet + sofa", "King + queen bed + sofa bed", "Kingsize- + Queensize-Bett + Schlafsofa", "King-size + двуспальная кровать + диван"),
  kingSofa: l("King krevet + sofa", "King bed + sofa bed", "Kingsize-Bett + Schlafsofa", "Кровать king-size + диван-кровать"),
  twoKing: l("2 king kreveta", "2 king beds", "2 Kingsize-Betten", "2 кровати king-size"),
};

export type Room = {
  slug: string;
  category: "room" | "suite";
  name: L10n;
  size: number; // m²
  guests: number;
  beds: L10n;
  short: L10n;
  description: L10n;
  highlights: L10n<string[]>;
  photos: Photo[];
};

/**
 * Room types and sizes follow the hotel's current OTA listings.
 * TODO: confirm sizes, occupancy, bed setup — and which real room each photo set shows — with the hotel.
 */
export const rooms: Room[] = [
  {
    slug: "standard-double",
    category: "room",
    name: l("Standardna dvokrevetna soba", "Standard Double Room", "Standard-Doppelzimmer", "Стандартный двухместный номер"),
    size: 25,
    guests: 2,
    beds: beds.queen,
    short: l(
      "Elegantna i mirna soba za dvoje, uređena sa pažnjom prema svakom detalju.",
      "An elegant, quiet room for two, furnished with attention to every detail.",
      "Ein elegantes, ruhiges Zimmer für zwei, mit Liebe zum Detail eingerichtet.",
      "Элегантный и тихий номер для двоих, оформленный с вниманием к каждой детали.",
    ),
    description: l(
      "Standardna dvokrevetna soba namenjena je parovima i poslovnim gostima. Raspolaže udobnim bračnim krevetom, radnim stolom i kupatilom sa tušem, a mirna lokacija omogućava kvalitetan odmor nakon dana provedenog u gradu.",
      "The Standard Double Room is designed for couples and business travellers. It offers a comfortable queen bed, a work desk and a bathroom with shower, while the quiet location ensures restful nights after a day in the city.",
      "Das Standard-Doppelzimmer richtet sich an Paare und Geschäftsreisende. Es bietet ein bequemes Queensize-Bett, einen Schreibtisch und ein Duschbad, und die ruhige Lage sorgt nach einem Tag in der Stadt für erholsame Nächte.",
      "Стандартный двухместный номер предназначен для пар и деловых гостей. Удобная двуспальная кровать, рабочий стол и ванная комната с душем, а спокойное расположение обеспечивает полноценный отдых после дня в городе.",
    ),
    highlights: list("ac", "tv", "minibar", "safe", "desk", "wifi"),
    photos: photosOf("srebrno-bela"),
  },
  {
    slug: "double-with-sauna",
    category: "room",
    name: l("Dvokrevetna soba sa saunom", "Double Room with Sauna", "Doppelzimmer mit Sauna", "Двухместный номер с сауной"),
    size: 25,
    guests: 2,
    beds: beds.queen,
    short: l(
      "Privatna sauna u sobi, za wellness ritual u potpunoj privatnosti.",
      "A private in-room sauna, for a wellness ritual in complete privacy.",
      "Eine private Sauna im Zimmer – für Ihr Wellness-Ritual in vollkommener Privatsphäre.",
      "Собственная сауна в номере для велнес-ритуала в полной приватности.",
    ),
    description: l(
      "Soba sa sopstvenom saunom namenjena je gostima koji wellness žele da dožive bez napuštanja sobe. Nakon saune čekaju Vas mekani kućni ogrtači, papuče i udoban bračni krevet.",
      "A room with its own sauna, for guests who wish to enjoy wellness without leaving their room. After the sauna, soft bathrobes, slippers and a comfortable queen bed await you.",
      "Ein Zimmer mit eigener Sauna für Gäste, die Wellness genießen möchten, ohne ihr Zimmer zu verlassen. Danach erwarten Sie weiche Bademäntel, Hausschuhe und ein bequemes Queensize-Bett.",
      "Номер с собственной сауной для гостей, желающих наслаждаться велнесом, не покидая номера. После сауны Вас ждут мягкие халаты, тапочки и удобная двуспальная кровать.",
    ),
    highlights: list("privateSauna", "robes", "ac", "tv", "minibar", "wifi"),
    photos: photosOf("crni-krevet"),
  },
  {
    slug: "triple",
    category: "room",
    name: l("Trokrevetna soba", "Triple Room", "Dreibettzimmer", "Трёхместный номер"),
    size: 30,
    guests: 3,
    beds: beds.queenSofa,
    short: l(
      "Prostrana soba za troje, pogodna za porodice i prijatelje na putovanju.",
      "A spacious room for three, ideal for families and friends travelling together.",
      "Ein geräumiges Zimmer für drei, ideal für Familien und Freunde auf Reisen.",
      "Просторный номер для троих, идеальный для семей и друзей.",
    ),
    description: l(
      "Trokrevetna soba od 30 m² raspolaže bračnim krevetom i sofom na razvlačenje, sa dovoljno prostora za opušten boravak i kupatilom sa tušem.",
      "At 30 m², the Triple Room offers a queen bed and a sofa bed, ample space for a relaxed stay and a bathroom with shower.",
      "Das 30 m² große Dreibettzimmer bietet ein Queensize-Bett, ein Schlafsofa, viel Raum für einen entspannten Aufenthalt und ein Duschbad.",
      "Трёхместный номер площадью 30 м² с двуспальной кроватью и диваном-кроватью, просторный для комфортного отдыха, с ванной комнатой с душем.",
    ),
    highlights: list("sofa", "ac", "tv", "minibar", "safe", "wifi"),
    photos: photosOf("belo-crna"),
  },
  {
    slug: "deluxe-quadruple",
    category: "room",
    name: l("Deluxe četvorokrevetna soba", "Deluxe Quadruple Room", "Deluxe-Vierbettzimmer", "Четырёхместный номер Делюкс"),
    size: 45,
    guests: 4,
    beds: beds.queensSofa,
    short: l(
      "Četrdeset pet kvadratnih metara udobnosti za celu porodicu.",
      "Forty-five square metres of comfort for the whole family.",
      "Fünfundvierzig Quadratmeter Komfort für die ganze Familie.",
      "Сорок пять квадратных метров комфорта для всей семьи.",
    ),
    description: l(
      "Deluxe četvorokrevetna soba uređena je za porodični boravak: prostrana i svetla, sa više ležajeva i dodatnim toaletom. Deca do pet godina borave besplatno, u dečjem krevecu.",
      "The Deluxe Quadruple Room is designed for family stays: spacious and bright, with several beds and an additional toilet. Children up to five years of age stay free of charge in a cot.",
      "Das Deluxe-Vierbettzimmer ist für Familienaufenthalte eingerichtet: geräumig und hell, mit mehreren Betten und einem zusätzlichen WC. Kinder bis fünf Jahre übernachten kostenfrei im Kinderbett.",
      "Четырёхместный номер Делюкс создан для семейного отдыха: просторный и светлый, с несколькими кроватями и дополнительным туалетом. Дети до пяти лет размещаются бесплатно в детской кроватке.",
    ),
    highlights: list("extraToilet", "sofa", "ac", "tv", "minibar", "cot"),
    photos: photosOf("crno-zlatna"),
  },
  {
    slug: "premium-quadruple",
    category: "room",
    name: l("Premium četvorokrevetna soba", "Premium Quadruple Room", "Premium-Vierbettzimmer", "Четырёхместный номер Премиум"),
    size: 45,
    guests: 4,
    beds: beds.kingQueenSofa,
    short: l(
      "Komfor za četvoro, sa king krevetom i zasebnim prostorom za sedenje.",
      "Comfort for four, with a king bed and a separate seating area.",
      "Komfort für vier, mit Kingsize-Bett und separater Sitzecke.",
      "Комфорт для четверых, с кроватью king-size и отдельной зоной отдыха.",
    ),
    description: l(
      "Premium četvorokrevetna soba spaja prostranost i eleganciju: king krevet, dodatni bračni krevet, sofa i zona za sedenje čine je idealnom za porodice i prijatelje koji putuju zajedno.",
      "The Premium Quadruple Room combines space and elegance: a king bed, an additional queen bed, a sofa and a seating area make it ideal for families and friends travelling together.",
      "Das Premium-Vierbettzimmer verbindet Großzügigkeit und Eleganz: Kingsize-Bett, zusätzliches Queensize-Bett, Sofa und Sitzecke machen es ideal für Familien und Freunde, die gemeinsam reisen.",
      "Четырёхместный номер Премиум сочетает простор и элегантность: кровать king-size, дополнительная двуспальная кровать, диван и зона отдыха делают его идеальным для семей и друзей.",
    ),
    highlights: list("king", "seating", "extraToilet", "ac", "tv", "minibar"),
    photos: photosOf("narandzasta"),
  },
  {
    slug: "junior-suite-spa",
    category: "suite",
    name: l("Junior apartman sa privatnim spa pristupom", "Junior Suite with Private Spa Access", "Juniorsuite mit privatem Spa-Zugang", "Джуниор-сьют с приватным спа"),
    size: 35,
    guests: 2,
    beds: beds.queen,
    short: l(
      "Romantičan junior apartman sa privatnim terminom u spa centru.",
      "A romantic junior suite with a private session in the spa.",
      "Eine romantische Juniorsuite mit privater Zeit im Spa.",
      "Романтичный джуниор-сьют с приватным временем в спа.",
    ),
    description: l(
      "Junior apartman zamišljen je za parove. Uz boravak je uključen privatni termin u spa centru, kada su bazen, sauna i đakuzi rezervisani isključivo za Vas.",
      "The Junior Suite is conceived for couples. Your stay includes a private spa session, during which the pool, sauna and jacuzzi are reserved exclusively for you.",
      "Die Juniorsuite ist für Paare gedacht. Zu Ihrem Aufenthalt gehört eine private Spa-Zeit, in der Pool, Sauna und Whirlpool ausschließlich Ihnen vorbehalten sind.",
      "Джуниор-сьют задуман для пар. В проживание входит приватное время в спа, когда бассейн, сауна и джакузи забронированы исключительно для Вас.",
    ),
    highlights: list("privateSpa", "robes", "ac", "tv", "minibar", "wifi"),
    photos: photosOf("kamena"),
  },
  {
    slug: "suite-spa",
    category: "suite",
    name: l("Apartman sa saunom i đakuzijem", "Suite with Sauna and Jacuzzi", "Suite mit Sauna und Whirlpool", "Люкс с сауной и джакузи"),
    size: 50,
    guests: 3,
    beds: beds.queenSofa,
    short: l(
      "Pedeset kvadratnih metara elegancije, sa sopstvenom saunom i đakuzijem.",
      "Fifty square metres of elegance, with a private sauna and jacuzzi.",
      "Fünfzig Quadratmeter Eleganz mit eigener Sauna und Whirlpool.",
      "Пятьдесят квадратных метров элегантности с собственной сауной и джакузи.",
    ),
    description: l(
      "Prostrani apartman sa zasebnim dnevnim boravkom, privatnom saunom i đakuzijem u okviru apartmana. Idealan za proslavu godišnjice ili vikend posvećen potpunom opuštanju.",
      "A spacious suite with a separate living area, a private sauna and a jacuzzi within the suite. Ideal for an anniversary or a weekend devoted entirely to relaxation.",
      "Eine großzügige Suite mit separatem Wohnbereich, privater Sauna und Whirlpool in der Suite. Ideal für einen Jahrestag oder ein Wochenende ganz im Zeichen der Entspannung.",
      "Просторный люкс с отдельной гостиной, собственной сауной и джакузи. Идеален для годовщины или выходных, полностью посвящённых отдыху.",
    ),
    highlights: list("privateSauna", "privateSpa", "livingRoom", "robes", "ac", "tv"),
    photos: photosOf("spa-apartman"),
  },
  {
    slug: "royal-suite",
    category: "suite",
    name: l("Zlatni apartman", "Golden Suite", "Goldene Suite", "Золотой люкс"),
    size: 37,
    guests: 4,
    beds: beds.kingSofa,
    short: l(
      "Raskošan apartman u zlatnim tonovima, sa king krevetom i salonom.",
      "A lavish suite in golden tones, with a king bed and a lounge.",
      "Eine prachtvolle Suite in Goldtönen, mit Kingsize-Bett und Salon.",
      "Роскошный люкс в золотых тонах с кроватью king-size и салоном.",
    ),
    description: l(
      "Zlatni apartman spaja raskoš i toplinu: tapacirani zidovi, kristalni luster, king krevet i salon sa sofom. Za goste koji od boravka očekuju nešto više.",
      "The Golden Suite unites opulence and warmth: upholstered walls, a crystal chandelier, a king bed and a lounge with sofa. For guests who expect a little more from their stay.",
      "Die Goldene Suite vereint Pracht und Wärme: gepolsterte Wände, ein Kristallleuchter, ein Kingsize-Bett und ein Salon mit Sofa. Für Gäste, die etwas mehr erwarten.",
      "Золотой люкс сочетает роскошь и уют: обитые стены, хрустальная люстра, кровать king-size и салон с диваном. Для гостей, которые ждут от отдыха большего.",
    ),
    highlights: list("king", "lounge", "robes", "ac", "tv", "minibar"),
    photos: photosOf("zlatni-apartman"),
  },
  {
    slug: "presidential-suite",
    category: "suite",
    name: l("Predsednički apartman", "Presidential Suite", "Präsidentensuite", "Президентский люкс"),
    size: 70,
    guests: 4,
    beds: beds.twoKing,
    short: l(
      "Sedamdeset kvadratnih metara, krevet sa baldahinom i sauna uključena u cenu.",
      "Seventy square metres, a four-poster bed and the sauna included.",
      "Siebzig Quadratmeter, ein Himmelbett und Sauna inklusive.",
      "Семьдесят квадратных метров, кровать с балдахином и сауна включена.",
    ),
    description: l(
      "Predsednički apartman od 70 m² raspolaže sa dve spavaće zone, među kojima je i upečatljiv krevet sa baldahinom, kao i prostranim salonom. Sauna i usluga u sobi uključeni su u cenu, za boravak bez ijedne brige.",
      "The 70 m² Presidential Suite offers two sleeping areas, including a striking four-poster bed, and a spacious lounge. Sauna and room service are included, for an entirely carefree stay.",
      "Die 70 m² große Präsidentensuite bietet zwei Schlafbereiche, darunter ein eindrucksvolles Himmelbett, sowie einen großzügigen Salon. Sauna und Zimmerservice sind inklusive – für einen völlig sorgenfreien Aufenthalt.",
      "Президентский люкс площадью 70 м² включает две спальные зоны, в том числе впечатляющую кровать с балдахином, и просторный салон. Сауна и обслуживание в номере включены в стоимость.",
    ),
    highlights: list("saunaIncl", "roomServiceIncl", "lounge", "twoKing", "tv", "robes"),
    photos: photosOf("apartman-baldahin"),
  },
  {
    slug: "suite-private-pool",
    category: "suite",
    name: l("Apartman sa privatnim bazenom", "Suite with Private Pool", "Suite mit privatem Pool", "Люкс с собственным бассейном"),
    size: 200,
    guests: 3,
    beds: beds.kingSofa,
    short: l(
      "Dvesta kvadratnih metara privatnosti, sa sopstvenim bazenom.",
      "Two hundred square metres of privacy, with a pool of your own.",
      "Zweihundert Quadratmeter Privatsphäre mit eigenem Pool.",
      "Двести квадратных метров приватности с собственным бассейном.",
    ),
    description: l(
      "Naš najekskluzivniji smeštaj: 200 m² sa privatnim bazenom, saunom i prostranim salonom. Za posebne prilike, proslave i goste kojima je privatnost na prvom mestu.",
      "Our most exclusive accommodation: 200 m² with a private pool, sauna and a spacious lounge. For special occasions, celebrations and guests for whom privacy comes first.",
      "Unsere exklusivste Unterkunft: 200 m² mit privatem Pool, Sauna und großzügigem Salon. Für besondere Anlässe, Feiern und Gäste, denen Privatsphäre am wichtigsten ist.",
      "Наше самое эксклюзивное размещение: 200 м² с собственным бассейном, сауной и просторным салоном. Для особых случаев, праздников и гостей, для которых приватность важнее всего.",
    ),
    highlights: list("privatePool", "sauna", "roomService", "lounge", "king", "robes"),
    photos: photosOf("beli-apartman"),
  },
];

export const getRoom = (slug: string) => rooms.find((room) => room.slug === slug);
