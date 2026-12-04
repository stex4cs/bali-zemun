import { l, locales, type L10n } from "@/lib/i18n";
import type { Photo } from "@/lib/images";
import { folderPhotos, leadPhoto, type RoomFolder } from "./room-photos";

/*
 * Room categories, prices and photo folders as provided by the hotel (2026-12-04).
 * Folder numbers refer to ~/Downloads/Bali_sortirano (photos come from the corrected set).
 * Prices are per night, in euros, for the whole unit.
 */

const amenity = {
  ac: l("Klima-uređaj", "Air conditioning", "Klimaanlage", "Кондиционер"),
  minibar: l("Mini-bar", "Minibar", "Minibar", "Мини-бар"),
  bathroom: l("Kupatilo", "Private bathroom", "Eigenes Bad", "Ванная комната"),
  tv: l("Televizor", "Television", "Fernseher", "Телевизор"),
  safe: l("Sef", "Safe", "Safe", "Сейф"),
  desk: l("Radni sto", "Work desk", "Schreibtisch", "Рабочий стол"),
  wifi: l("Bežični internet", "Wi-Fi", "WLAN", "Wi-Fi"),
  wardrobe: l("Ormar", "Wardrobe", "Kleiderschrank", "Шкаф"),
  kitchen: l("Privatna kuhinja", "Private kitchen", "Eigene Küche", "Собственная кухня"),
  sofaBed: l("Sofa na razvlačenje", "Sofa bed", "Schlafsofa", "Диван-кровать"),
  privateSauna: l("Privatna sauna", "Private sauna", "Private Sauna", "Собственная сауна"),
  jacuzzi: l("Privatni đakuzi", "Private jacuzzi", "Privater Whirlpool", "Собственное джакузи"),
  poolAccess: l("Privatni ulaz u bazen", "Private access to the pool", "Privater Zugang zum Pool", "Отдельный вход в бассейн"),
  privatePool: l("Privatni bazen", "Private pool", "Privater Pool", "Собственный бассейн"),
  robes: l("Kućni ogrtači i papuče", "Bathrobes & slippers", "Bademäntel & Hausschuhe", "Халаты и тапочки"),
};
type AmenityKey = keyof typeof amenity;

/** The hotel's standard room equipment, followed by any extras. */
const STANDARD: AmenityKey[] = ["ac", "minibar", "bathroom", "tv", "safe", "desk", "wifi", "wardrobe"];
const list = (...extra: AmenityKey[]): L10n<string[]> => {
  const keys = [...extra, ...STANDARD];
  return Object.fromEntries(locales.map((lang) => [lang, keys.map((k) => amenity[k][lang])])) as L10n<string[]>;
};

export type Price = { guests: number; breakfast: number; noBreakfast?: number };

export type Room = {
  slug: string;
  category: "room" | "suite";
  name: L10n;
  guests: number;
  beds: L10n;
  short: L10n;
  description: L10n;
  highlights: L10n<string[]>;
  photos: Photo[];
  /** Empty = price on request. */
  prices: Price[];
  /** Part of the Royal collection (Caesar Palace, Kleopatra). */
  royal?: boolean;
};

/** `bathroom: true` adds the best bathroom photo (folder 11) after the room photos. */
const room = (r: Omit<Room, "photos"> & { folders: RoomFolder[]; bathroom?: boolean }): Room => {
  const { folders, bathroom, ...rest } = r;
  const photos = folderPhotos(folders, r.name);
  return { ...rest, photos: bathroom ? [...photos, leadPhoto("11", r.name)] : photos };
};

/** Lowest nightly price of a room, or null when on request. */
export const fromPrice = (r: Room) =>
  r.prices.length ? Math.min(...r.prices.flatMap((p) => [p.breakfast, p.noBreakfast ?? p.breakfast])) : null;

export const rooms: Room[] = [
  room({
    slug: "standard-single",
    category: "room",
    name: l("Standardna jednokrevetna soba", "Standard Single Room", "Standard-Einzelzimmer", "Стандартный одноместный номер"),
    guests: 1,
    beds: l("Krevet za jednu osobu", "Bed for one guest", "Bett für eine Person", "Кровать для одного гостя"),
    short: l(
      "Mirna i udobna soba za jednu osobu, idealna za poslovni boravak.",
      "A quiet, comfortable room for one guest, ideal for a business stay.",
      "Ein ruhiges, komfortables Zimmer für eine Person, ideal für Geschäftsreisende.",
      "Тихий и уютный номер для одного гостя, идеальный для деловой поездки.",
    ),
    description: l(
      "Standardna jednokrevetna soba namenjena je gostima koji putuju sami, poslovno ili radi odmora. Soba je opremljena klima-uređajem, mini-barom, televizorom, sefom, radnim stolom, ormarom i sopstvenim kupatilom, uz besplatan bežični internet.",
      "The Standard Single Room is designed for guests travelling alone, whether for business or leisure. It is equipped with air conditioning, a minibar, television, safe, work desk, wardrobe and a private bathroom, with complimentary Wi-Fi.",
      "Das Standard-Einzelzimmer richtet sich an Alleinreisende, ob geschäftlich oder privat. Es verfügt über Klimaanlage, Minibar, Fernseher, Safe, Schreibtisch, Kleiderschrank und ein eigenes Bad, dazu kostenfreies WLAN.",
      "Стандартный одноместный номер предназначен для гостей, путешествующих в одиночку, по делам или на отдых. В номере есть кондиционер, мини-бар, телевизор, сейф, рабочий стол, шкаф и собственная ванная комната, а также бесплатный Wi-Fi.",
    ),
    highlights: list(),
    prices: [{ guests: 1, breakfast: 55, noBreakfast: 50 }],
    folders: ["24", "05", "06", "10", "27"],
    bathroom: true,
  }),
  room({
    slug: "standard-double",
    category: "room",
    name: l("Standardna dvokrevetna soba", "Standard Double Room", "Standard-Doppelzimmer", "Стандартный двухместный номер"),
    guests: 2,
    beds: l(
      "Bračni krevet ili dva odvojena kreveta",
      "Double bed or two separate beds",
      "Doppelbett oder zwei Einzelbetten",
      "Двуспальная кровать или две отдельные",
    ),
    short: l(
      "Elegantna soba za dvoje, sa bračnim krevetom ili dva odvojena kreveta, po Vašem izboru.",
      "An elegant room for two, with a double bed or two separate beds, as you prefer.",
      "Ein elegantes Zimmer für zwei, nach Wunsch mit Doppelbett oder zwei Einzelbetten.",
      "Элегантный номер для двоих, с двуспальной кроватью или двумя отдельными, по Вашему выбору.",
    ),
    description: l(
      "Standardna dvokrevetna soba dostupna je u dve varijante, sa bračnim krevetom ili sa dva odvojena kreveta. Svaka soba uređena je u sopstvenom stilu i opremljena klima-uređajem, mini-barom, televizorom, sefom, radnim stolom, ormarom i kupatilom, uz besplatan bežični internet.",
      "The Standard Double Room is available in two configurations, with a double bed or with two separate beds. Each room is designed in its own style and equipped with air conditioning, a minibar, television, safe, work desk, wardrobe and a private bathroom, with complimentary Wi-Fi.",
      "Das Standard-Doppelzimmer gibt es in zwei Varianten, mit Doppelbett oder mit zwei Einzelbetten. Jedes Zimmer ist in eigenem Stil gestaltet und mit Klimaanlage, Minibar, Fernseher, Safe, Schreibtisch, Kleiderschrank und eigenem Bad ausgestattet, dazu kostenfreies WLAN.",
      "Стандартный двухместный номер доступен в двух вариантах: с двуспальной кроватью или с двумя отдельными кроватями. Каждый номер оформлен в собственном стиле и оснащён кондиционером, мини-баром, телевизором, сейфом, рабочим столом, шкафом и ванной комнатой, а также бесплатным Wi-Fi.",
    ),
    highlights: list(),
    prices: [{ guests: 2, breakfast: 60, noBreakfast: 55 }],
    folders: ["33", "24", "05", "06", "10", "27", "28", "19", "20"],
    bathroom: true,
  }),
  room({
    slug: "triple",
    category: "room",
    name: l("Trokrevetna soba", "Triple Room", "Dreibettzimmer", "Трёхместный номер"),
    guests: 3,
    beds: l("Tri ležaja", "Three beds", "Drei Schlafplätze", "Три спальных места"),
    short: l(
      "Prostrana soba za troje, za porodice i prijatelje na putovanju.",
      "A spacious room for three, for families and friends travelling together.",
      "Ein geräumiges Zimmer für drei, für Familien und Freunde auf Reisen.",
      "Просторный номер для троих, для семей и друзей в путешествии.",
    ),
    description: l(
      "Trokrevetne sobe hotela Bali Colosseum pružaju dovoljno prostora za opušten boravak troje gostiju. Svaka je uređena drugačije, a sve su opremljene klima-uređajem, mini-barom, televizorom, sefom, radnim stolom, ormarom i kupatilom.",
      "The triple rooms at Bali Colosseum offer ample space for a relaxed stay for three guests. Each is designed differently, and all are equipped with air conditioning, a minibar, television, safe, work desk, wardrobe and a private bathroom.",
      "Die Dreibettzimmer des Bali Colosseum bieten drei Gästen viel Raum für einen entspannten Aufenthalt. Jedes ist anders gestaltet, alle verfügen über Klimaanlage, Minibar, Fernseher, Safe, Schreibtisch, Kleiderschrank und eigenes Bad.",
      "Трёхместные номера отеля Bali Colosseum дают достаточно пространства для спокойного отдыха троих гостей. Каждый оформлен по-своему, все оснащены кондиционером, мини-баром, телевизором, сейфом, рабочим столом, шкафом и ванной комнатой.",
    ),
    highlights: list(),
    prices: [{ guests: 3, breakfast: 80, noBreakfast: 70 }],
    folders: ["29", "22", "23", "30", "32", "19", "20"],
  }),
  room({
    slug: "quadruple",
    category: "room",
    name: l("Četvorokrevetna soba", "Quadruple Room", "Vierbettzimmer", "Четырёхместный номер"),
    guests: 4,
    beds: l("Četiri ležaja", "Four beds", "Vier Schlafplätze", "Четыре спальных места"),
    short: l(
      "Udobnost za celu porodicu, za dve do četiri osobe.",
      "Comfort for the whole family, for two to four guests.",
      "Komfort für die ganze Familie, für zwei bis vier Personen.",
      "Комфорт для всей семьи, для двух–четырёх гостей.",
    ),
    description: l(
      "Četvorokrevetna soba namenjena je porodicama i manjim grupama. Prostrana je i svetla, a opremljena klima-uređajem, mini-barom, televizorom, sefom, radnim stolom, ormarom i kupatilom. Pojedine sobe ove kategorije imaju i sofu na razvlačenje i privatnu kuhinju.",
      "The Quadruple Room is designed for families and small groups. It is spacious and bright, equipped with air conditioning, a minibar, television, safe, work desk, wardrobe and a private bathroom. Some rooms in this category also offer a sofa bed and a private kitchen.",
      "Das Vierbettzimmer ist für Familien und kleine Gruppen gedacht. Es ist geräumig und hell und mit Klimaanlage, Minibar, Fernseher, Safe, Schreibtisch, Kleiderschrank und eigenem Bad ausgestattet. Einige Zimmer dieser Kategorie bieten zudem ein Schlafsofa und eine eigene Küche.",
      "Четырёхместный номер предназначен для семей и небольших компаний. Он просторный и светлый, оснащён кондиционером, мини-баром, телевизором, сейфом, рабочим столом, шкафом и ванной комнатой. В некоторых номерах этой категории есть также диван-кровать и собственная кухня.",
    ),
    highlights: list(),
    prices: [
      { guests: 4, breakfast: 90 },
      { guests: 3, breakfast: 80 },
      { guests: 2, breakfast: 70 },
    ],
    folders: ["07", "19", "20"],
  }),
  room({
    slug: "junior-suite",
    category: "suite",
    name: l("Junior apartman", "Junior Suite", "Juniorsuite", "Джуниор-сьют"),
    guests: 2,
    beds: l("Bračni krevet", "Double bed", "Doppelbett", "Двуспальная кровать"),
    short: l(
      "Apartman sa privatnim ulazom u bazen i sopstvenom saunom.",
      "A suite with private access to the pool and its own sauna.",
      "Eine Suite mit privatem Zugang zum Pool und eigener Sauna.",
      "Люкс с отдельным входом в бассейн и собственной сауной.",
    ),
    description: l(
      "Junior apartman spaja privatnost i wellness: raspolaže privatnim ulazom u bazen i sopstvenom saunom, a uređen je za boravak jedne ili dve osobe. Idealan izbor za romantičan vikend ili predah posvećen opuštanju.",
      "The Junior Suite combines privacy and wellness: it offers private access to the pool and a sauna of its own, and is designed for one or two guests. An ideal choice for a romantic weekend or a break devoted to relaxation.",
      "Die Juniorsuite verbindet Privatsphäre und Wellness: mit privatem Zugang zum Pool und eigener Sauna, eingerichtet für eine oder zwei Personen. Die ideale Wahl für ein romantisches Wochenende oder eine Auszeit voller Entspannung.",
      "Джуниор-сьют сочетает приватность и велнес: отдельный вход в бассейн и собственная сауна, рассчитан на одного или двух гостей. Идеальный выбор для романтических выходных или отдыха, посвящённого расслаблению.",
    ),
    highlights: list("poolAccess", "privateSauna", "robes"),
    prices: [
      { guests: 2, breakfast: 100 },
      { guests: 1, breakfast: 90 },
    ],
    folders: ["09", "21"],
  }),
  room({
    slug: "suite-private-spa",
    category: "suite",
    name: l("Apartman sa privatnim ulazom u bazen", "Suite with Private Spa Access", "Suite mit privatem Spa-Zugang", "Люкс с отдельным входом в спа"),
    guests: 4,
    beds: l("Četiri ležaja, krevet sa baldahinom", "Four beds, incl. a four-poster bed", "Vier Schlafplätze, darunter ein Himmelbett", "Четыре места, в т. ч. кровать с балдахином"),
    short: l(
      "Četvorokrevetni apartman sa krevetom sa baldahinom i privatnim ulazom u bazen.",
      "A four-guest suite with a four-poster bed and private access to the pool.",
      "Eine Suite für vier mit Himmelbett und privatem Zugang zum Pool.",
      "Люкс для четверых с кроватью с балдахином и отдельным входом в бассейн.",
    ),
    description: l(
      "Prostrani apartman za do četiri osobe, sa upečatljivim krevetom sa baldahinom, salonom i privatnim ulazom u bazen. Savršen za porodični boravak ili proslavu u potpunoj privatnosti.",
      "A spacious suite for up to four guests, with a striking four-poster bed, a lounge and private access to the pool. Perfect for a family stay or a celebration in complete privacy.",
      "Eine großzügige Suite für bis zu vier Personen, mit eindrucksvollem Himmelbett, Salon und privatem Zugang zum Pool. Perfekt für einen Familienaufenthalt oder eine Feier in völliger Privatsphäre.",
      "Просторный люкс для четырёх гостей с впечатляющей кроватью с балдахином, салоном и отдельным входом в бассейн. Идеален для семейного отдыха или праздника в полной приватности.",
    ),
    highlights: list("poolAccess", "robes"),
    prices: [
      { guests: 4, breakfast: 130, noBreakfast: 120 },
      { guests: 3, breakfast: 120, noBreakfast: 110 },
    ],
    folders: ["04"],
  }),
  room({
    slug: "deluxe-sauna",
    category: "suite",
    name: l("Deluxe apartman sa privatnom saunom", "Deluxe Suite with Private Sauna", "Deluxe-Suite mit privater Sauna", "Делюкс-люкс с собственной сауной"),
    guests: 4,
    beds: l("Četiri ležaja", "Four beds", "Vier Schlafplätze", "Четыре спальных места"),
    short: l(
      "Četvorokrevetni apartman sa sopstvenom saunom, za dve do četiri osobe.",
      "A four-guest suite with its own sauna, for two to four guests.",
      "Eine Suite für zwei bis vier Personen mit eigener Sauna.",
      "Люкс с собственной сауной для двух–четырёх гостей.",
    ),
    description: l(
      "Deluxe apartman nudi prostor za do četiri osobe i privatnu saunu u okviru apartmana. Wellness ritual bez napuštanja sobe, uz kućne ogrtače i papuče, čini ga omiljenim izborom porodica i prijatelja.",
      "The Deluxe Suite offers space for up to four guests and a private sauna within the suite. A wellness ritual without leaving your room, with bathrobes and slippers provided, makes it a favourite with families and friends.",
      "Die Deluxe-Suite bietet Platz für bis zu vier Personen und eine private Sauna in der Suite. Wellness, ohne das Zimmer zu verlassen, mit Bademänteln und Hausschuhen, macht sie zum Favoriten von Familien und Freunden.",
      "Делюкс-люкс рассчитан на четырёх гостей и имеет собственную сауну. Велнес-ритуал, не выходя из номера, с халатами и тапочками, делает его любимым выбором семей и друзей.",
    ),
    highlights: list("privateSauna", "robes"),
    prices: [
      { guests: 4, breakfast: 120 },
      { guests: 3, breakfast: 110 },
      { guests: 2, breakfast: 100 },
    ],
    folders: ["25", "26", "31", "07"],
  }),
  room({
    slug: "presidential-suite",
    category: "suite",
    name: l("Predsednički apartman", "Presidential Suite", "Präsidentensuite", "Президентский люкс"),
    guests: 4,
    beds: l("Četiri ležaja", "Four beds", "Vier Schlafplätze", "Четыре спальных места"),
    short: l(
      "Apartman sa privatnom saunom i đakuzijem, za dve do četiri osobe.",
      "A suite with a private sauna and jacuzzi, for two to four guests.",
      "Eine Suite mit privater Sauna und Whirlpool, für zwei bis vier Personen.",
      "Люкс с собственной сауной и джакузи для двух–четырёх гостей.",
    ),
    description: l(
      "Predsednički apartman raspolaže privatnom saunom i đakuzijem u okviru apartmana, kao i zasebnom spavaćom sobom sa dva kreveta. Za proslavu, godišnjicu ili boravak u kome je svaki detalj posvećen Vama.",
      "The Presidential Suite features a private sauna and jacuzzi within the suite, as well as a separate bedroom with two beds. For a celebration, an anniversary or a stay in which every detail is devoted to you.",
      "Die Präsidentensuite verfügt über private Sauna und Whirlpool in der Suite sowie ein separates Schlafzimmer mit zwei Betten. Für eine Feier, einen Jahrestag oder einen Aufenthalt, bei dem jedes Detail Ihnen gewidmet ist.",
      "Президентский люкс располагает собственной сауной и джакузи, а также отдельной спальней с двумя кроватями. Для праздника, годовщины или пребывания, где каждая деталь посвящена Вам.",
    ),
    highlights: list("privateSauna", "jacuzzi", "robes"),
    prices: [
      { guests: 4, breakfast: 300 },
      { guests: 3, breakfast: 250 },
      { guests: 2, breakfast: 200 },
    ],
    folders: ["03", "08"],
  }),
  room({
    slug: "caesar-palace",
    category: "suite",
    name: l("Royal apartman Caesar Palace", "Caesar Palace Royal Suite", "Royal-Suite Caesar Palace", "Королевский люкс Caesar Palace"),
    royal: true,
    guests: 4,
    beds: l("Četiri ležaja", "Four beds", "Vier Schlafplätze", "Четыре спальных места"),
    short: l(
      "Naš najraskošniji apartman, sa privatnim bazenom u ambijentu pećine, saunom i đakuzijem.",
      "Our most lavish suite, with a private grotto pool, sauna and jacuzzi.",
      "Unsere prachtvollste Suite, mit privatem Grottenpool, Sauna und Whirlpool.",
      "Наш самый роскошный люкс с собственным бассейном-гротом, сауной и джакузи.",
    ),
    description: l(
      "Apartman Caesar Palace, zajedno sa apartmanom Kleopatra, čini Royal kolekciju hotela Bali Colosseum: zidovi tapacirani u zlatnim tonovima, kristalni luster i sopstveni wellness u ambijentu pećine, sa bazenom, slapom, saunom i đakuzijem, samo za Vas. Za posebne prilike i goste kojima je privatnost na prvom mestu.",
      "Together with the Cleopatra Suite, the Caesar Palace Suite forms the Royal Collection of Bali Colosseum: walls upholstered in golden tones, a crystal chandelier and a private grotto spa with a pool, waterfall, sauna and jacuzzi, reserved for you alone. For special occasions and guests for whom privacy comes first.",
      "Gemeinsam mit der Suite Kleopatra bildet die Caesar-Palace-Suite die Royal-Kollektion des Bali Colosseum: in Goldtönen gepolsterte Wände, ein Kristallleuchter und ein privates Grotten-Spa mit Pool, Wasserfall, Sauna und Whirlpool, ganz für Sie allein. Für besondere Anlässe und Gäste, denen Privatsphäre am wichtigsten ist.",
      "Вместе с люксом «Клеопатра» люкс Caesar Palace образует королевскую коллекцию отеля Bali Colosseum: стены, обитые в золотых тонах, хрустальная люстра и собственный спа в гроте с бассейном, водопадом, сауной и джакузи только для Вас. Для особых случаев и гостей, для которых приватность важнее всего.",
    ),
    highlights: list("privatePool", "privateSauna", "jacuzzi", "robes"),
    prices: [
      { guests: 4, breakfast: 400 },
      { guests: 3, breakfast: 300 },
      { guests: 2, breakfast: 200 },
    ],
    folders: ["18", "15"],
  }),
  room({
    slug: "kleopatra",
    category: "suite",
    royal: true,
    name: l("Royal apartman Kleopatra", "Cleopatra Royal Suite", "Royal-Suite Kleopatra", "Королевский люкс «Клеопатра»"),
    guests: 4,
    beds: l("Četiri ležaja", "Four beds", "Vier Schlafplätze", "Четыре спальных места"),
    short: l(
      "Apartman u zlatnim tonovima, sa sopstvenim wellnessom u ambijentu pećine.",
      "A suite in golden tones, with its own wellness area set in a grotto.",
      "Eine Suite in Goldtönen mit eigenem Wellnessbereich in einer Grotte.",
      "Люкс в золотых тонах с собственной велнес-зоной в гроте.",
    ),
    description: l(
      "Apartman Kleopatra, zajedno sa apartmanom Caesar Palace, čini Royal kolekciju hotela Bali Colosseum. Tapacirani zidovi u zlatnim tonovima, kristalni luster i salon otvaraju se ka privatnom wellnessu u ambijentu pećine, sa bazenom, đakuzijem i slapom.",
      "Together with the Caesar Palace Suite, the Cleopatra Suite forms the Royal Collection of Bali Colosseum. Walls upholstered in golden tones, a crystal chandelier and a lounge open onto a private wellness area set in a grotto, with a pool, jacuzzi and waterfall.",
      "Gemeinsam mit der Caesar-Palace-Suite bildet die Suite Kleopatra die Royal-Kollektion des Bali Colosseum. In Goldtönen gepolsterte Wände, ein Kristallleuchter und ein Salon öffnen sich zu einem privaten Wellnessbereich in einer Grotte, mit Pool, Whirlpool und Wasserfall.",
      "Вместе с люксом Caesar Palace люкс «Клеопатра» образует королевскую коллекцию отеля Bali Colosseum. Стены в золотых тонах, хрустальная люстра и салон открываются в приватную велнес-зону в гроте с бассейном, джакузи и водопадом.",
    ),
    highlights: list("privatePool", "jacuzzi", "robes"),
    prices: [
      { guests: 4, breakfast: 400 },
      { guests: 3, breakfast: 300 },
      { guests: 2, breakfast: 200 },
    ],
    folders: ["34"],
  }),
];

export const getRoom = (slug: string) => rooms.find((room) => room.slug === slug);
