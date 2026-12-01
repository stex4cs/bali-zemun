import { l, locales, type L10n } from "@/lib/i18n";
import { roomPhotos as r, type Photo } from "@/lib/images";

const amenity = {
  ac: l("Klima uređaj", "Air conditioning", "Klimaanlage", "Кондиционер"),
  tv: l("TV ravnog ekrana", "Flat-screen TV", "Flachbild-TV", "Телевизор с плоским экраном"),
  minibar: l("Mini-bar", "Minibar", "Minibar", "Мини-бар"),
  safe: l("Sef", "In-room safe", "Zimmersafe", "Сейф"),
  desk: l("Radni sto", "Work desk", "Schreibtisch", "Рабочий стол"),
  wifi: l("Besplatan Wi-Fi", "Free Wi-Fi", "Kostenloses WLAN", "Бесплатный Wi-Fi"),
  robes: l("Bademantili i papuče", "Bathrobes & slippers", "Bademäntel & Hausschuhe", "Халаты и тапочки"),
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
  roomServiceIncl: l("Room service uključen", "Room service included", "Zimmerservice inklusive", "Обслуживание в номере включено"),
  dining: l("Trpezarija", "Dining area", "Essbereich", "Обеденная зона"),
  twoKing: l("2 king kreveta", "2 king beds", "2 Kingsize-Betten", "2 кровати king-size"),
  privatePool: l("Privatni bazen", "Private pool", "Privater Pool", "Собственный бассейн"),
  sauna: l("Sauna", "Sauna", "Sauna", "Сауна"),
  roomService: l("Room service", "Room service", "Zimmerservice", "Обслуживание в номере"),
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
 * TODO: confirm sizes, occupancy and bed setup with the hotel.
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
      "Mirna soba za dvoje. Posle dana u gradu, baš ono što vam treba.",
      "A quiet room for two. Just what you need after a day in town.",
      "Ein ruhiges Zimmer für zwei. Genau richtig nach einem Tag in der Stadt.",
      "Тихий номер для двоих. То, что нужно после дня в городе.",
    ),
    description: l(
      "Dobar izbor za parove i za one koji dolaze poslom. Ima bračni krevet, radni sto, klimu i kupatilo sa tušem. Lepo se naspavate, a ujutru ste za petnaest minuta na aerodromu ili za dvadeset u gradu.",
      "A good pick for couples and business travellers. Queen bed, work desk, air conditioning and a bathroom with shower. You'll sleep well, and in the morning you're fifteen minutes from the airport or twenty from town.",
      "Gut für Paare und Geschäftsreisende. Queensize-Bett, Schreibtisch, Klimaanlage und Duschbad. Hier schlafen Sie gut, und morgens sind Sie in 15 Minuten am Flughafen oder in 20 in der Stadt.",
      "Хороший вариант для пар и тех, кто приехал по работе. Двуспальная кровать, рабочий стол, кондиционер и ванная с душем. Выспитесь как следует, а утром до аэропорта пятнадцать минут, до центра двадцать.",
    ),
    highlights: list("ac", "tv", "minibar", "safe", "desk", "wifi"),
    photos: [r.superior, r.superiorBath, r.twin],
  },
  {
    slug: "double-with-sauna",
    category: "room",
    name: l("Dvokrevetna soba sa saunom", "Double Room with Sauna", "Doppelzimmer mit Sauna", "Двухместный номер с сауной"),
    size: 25,
    guests: 2,
    beds: beds.queen,
    short: l(
      "Soba sa sopstvenom saunom. Ne morate ni da izlazite iz sobe.",
      "A room with its own sauna. You don't even have to leave the room.",
      "Ein Zimmer mit eigener Sauna. Sie müssen nicht einmal rausgehen.",
      "Номер со своей сауной. Даже выходить никуда не надо.",
    ),
    description: l(
      "Za one koji vole saunu, a ne vole gužvu. Sauna je u sobi i samo je vaša. Posle saune vas čekaju bademantil, papuče i veliki bračni krevet.",
      "For people who love a sauna but not a crowd. The sauna is in your room and it's all yours. Afterwards there's a bathrobe, slippers and a big comfy bed.",
      "Für alle, die Sauna lieben, aber keinen Trubel. Die Sauna ist im Zimmer und gehört nur Ihnen. Danach warten Bademantel, Hausschuhe und ein großes, bequemes Bett.",
      "Для тех, кто любит сауну, но не любит толпу. Сауна прямо в номере, и она только ваша. После неё ждут халат, тапочки и большая удобная кровать.",
    ),
    highlights: list("privateSauna", "robes", "ac", "tv", "minibar", "wifi"),
    photos: [r.corner, r.cornerBath, r.kingBath],
  },
  {
    slug: "triple",
    category: "room",
    name: l("Trokrevetna soba", "Triple Room", "Dreibettzimmer", "Трёхместный номер"),
    size: 30,
    guests: 3,
    beds: beds.queenSofa,
    short: l(
      "Ima mesta za troje. Za društvo ili roditelje sa detetom.",
      "Room for three. Great for friends or parents with a child.",
      "Platz für drei. Für Freunde oder Eltern mit Kind.",
      "Места хватит на троих. Для друзей или родителей с ребёнком.",
    ),
    description: l(
      "Soba od 30 kvadrata sa bračnim krevetom i sofom na razvlačenje. Ima dovoljno prostora da se niko ne sapliće o kofere, a kupatilo je sa tušem.",
      "A 30 m² room with a queen bed and a sofa bed. Enough space that nobody trips over the suitcases, and a bathroom with shower.",
      "Ein 30 m² großes Zimmer mit Queensize-Bett und Schlafsofa. Genug Platz, damit keiner über die Koffer stolpert, dazu ein Duschbad.",
      "Номер на 30 м² с двуспальной кроватью и диваном-кроватью. Места столько, что никто не спотыкается о чемоданы, ванная с душем.",
    ),
    highlights: list("sofa", "ac", "tv", "minibar", "safe", "wifi"),
    photos: [r.twin, r.twinBath, r.deluxeBed],
  },
  {
    slug: "deluxe-quadruple",
    category: "room",
    name: l("Deluxe četvorokrevetna soba", "Deluxe Quadruple Room", "Deluxe-Vierbettzimmer", "Четырёхместный номер Делюкс"),
    size: 45,
    guests: 4,
    beds: beds.queensSofa,
    short: l(
      "45 kvadrata za celu porodicu. Deca imaju gde da se igraju.",
      "45 m² for the whole family. The kids have room to play.",
      "45 m² für die ganze Familie. Die Kinder haben Platz zum Spielen.",
      "45 м² для всей семьи. Детям есть где поиграть.",
    ),
    description: l(
      "Napravljena za porodice: velika, svetla, sa više kreveta i dodatnim toaletom, pa nema čekanja ujutru. Deca do 5 godina spavaju besplatno u krevecu.",
      "Made for families: big, bright, with several beds and an extra toilet, so there's no queue in the morning. Children up to 5 sleep free in a cot.",
      "Für Familien gemacht: groß, hell, mehrere Betten und ein zusätzliches WC, damit morgens niemand anstehen muss. Kinder bis 5 Jahre schlafen kostenlos im Kinderbett.",
      "Создан для семей: большой, светлый, несколько кроватей и дополнительный туалет, чтобы утром не стоять в очереди. Дети до 5 лет спят бесплатно в детской кроватке.",
    ),
    highlights: list("extraToilet", "sofa", "ac", "tv", "minibar", "cot"),
    photos: [r.deluxeBed, r.deluxeBath, r.suiteLounge],
  },
  {
    slug: "premium-quadruple",
    category: "room",
    name: l("Premium četvorokrevetna soba", "Premium Quadruple Room", "Premium-Vierbettzimmer", "Четырёхместный номер Премиум"),
    size: 45,
    guests: 4,
    beds: beds.kingQueenSofa,
    short: l(
      "Za četvoro, sa velikim king krevetom i kutkom za sedenje.",
      "For four, with a big king bed and a corner to sit and relax.",
      "Für vier, mit großem Kingsize-Bett und gemütlicher Sitzecke.",
      "Для четверых, с большой кроватью king-size и уголком для отдыха.",
    ),
    description: l(
      "Velika soba sa king krevetom, još jednim bračnim krevetom i sofom. Ima i deo za sedenje, pa uveče može i partija karata. Odlična za porodicu ili dva para koja putuju zajedno.",
      "A big room with a king bed, another queen bed and a sofa. There's a seating area too, perfect for a game of cards in the evening. Great for a family or two couples travelling together.",
      "Ein großes Zimmer mit Kingsize-Bett, einem weiteren Queensize-Bett und Sofa. Dazu eine Sitzecke, ideal für eine Runde Karten am Abend. Perfekt für Familien oder zwei Paare.",
      "Большой номер с кроватью king-size, ещё одной двуспальной кроватью и диваном. Есть зона отдыха, можно вечером и в карты сыграть. Отлично для семьи или двух пар.",
    ),
    highlights: list("king", "seating", "extraToilet", "ac", "tv", "minibar"),
    photos: [r.kingBed, r.kingBath, r.suiteLounge2],
  },
  {
    slug: "junior-suite-spa",
    category: "suite",
    name: l("Junior apartman sa spa pristupom", "Junior Suite with Private Spa Access", "Juniorsuite mit privatem Spa", "Джуниор-сьют с приватным спа"),
    size: 35,
    guests: 2,
    beds: beds.queen,
    short: l(
      "Za parove. Bazen, sauna i đakuzi samo za vas dvoje.",
      "For couples. Pool, sauna and jacuzzi just for the two of you.",
      "Für Paare. Pool, Sauna und Whirlpool nur für Sie zwei.",
      "Для пар. Бассейн, сауна и джакузи только для вас двоих.",
    ),
    description: l(
      "Apartman za parove koji žele malo mira. Uz boravak dobijate termin u spa centru kad nema nikog drugog, samo vi, topla voda i tišina.",
      "A suite for couples who want some peace and quiet. Your stay includes a spa slot when nobody else is there, just you, the warm water and the quiet.",
      "Eine Suite für Paare, die ihre Ruhe wollen. Dazu gehört eine Zeit im Spa, in der sonst niemand da ist. Nur Sie, warmes Wasser und Stille.",
      "Люкс для пар, которым хочется тишины. В стоимость входит время в спа, когда там никого нет: только вы, тёплая вода и покой.",
    ),
    highlights: list("privateSpa", "robes", "ac", "tv", "minibar", "wifi"),
    photos: [r.suite, r.cornerSuiteBath, r.cornerSuiteLounge],
  },
  {
    slug: "suite-spa",
    category: "suite",
    name: l("Apartman sa spa pristupom", "Suite with Private Spa Access", "Suite mit privatem Spa", "Люкс с приватным спа"),
    size: 50,
    guests: 3,
    beds: beds.queenSofa,
    short: l(
      "50 kvadrata, poseban dnevni boravak i spa samo za vas.",
      "50 m², a separate living room and the spa all to yourselves.",
      "50 m², eigener Wohnbereich und das Spa ganz für Sie allein.",
      "50 м², отдельная гостиная и спа только для вас.",
    ),
    description: l(
      "Prostran apartman sa odvojenim dnevnim boravkom, pa može da se ostane i duže. Uz to ide privatan termin u spa centru. Lepo za godišnjicu ili vikend kad hoćete samo da se odmorite.",
      "A roomy suite with a separate living room, so it's comfortable for a longer stay. A private spa session comes with it. Lovely for an anniversary or a weekend when you just want to rest.",
      "Eine geräumige Suite mit separatem Wohnbereich, also auch für längere Aufenthalte bequem. Eine private Spa-Zeit ist dabei. Schön für einen Jahrestag oder ein Wochenende, an dem Sie einfach nur ausspannen wollen.",
      "Просторный люкс с отдельной гостиной, в нём удобно и надолго. К нему прилагается приватное время в спа. Хорошо на годовщину или на выходные, когда хочется просто отдохнуть.",
    ),
    highlights: list("privateSpa", "livingRoom", "robes", "ac", "tv", "minibar"),
    photos: [r.cornerSuiteLounge, r.signatureBed, r.shower],
  },
  {
    slug: "royal-suite",
    category: "suite",
    name: l("Royal apartman", "Royal Suite", "Royal Suite", "Королевский люкс"),
    size: 37,
    guests: 4,
    beds: beds.kingSofa,
    short: l(
      "King krevet i salon sa sofom, za duge večeri u miru.",
      "A king bed and a lounge with a sofa, for long quiet evenings.",
      "Kingsize-Bett und Salon mit Sofa, für lange, ruhige Abende.",
      "Кровать king-size и салон с диваном для долгих спокойных вечеров.",
    ),
    description: l(
      "Apartman za one koji vole da im je lepo. Veliki king krevet, salon sa sofom i dosta lepih sitnica. Ima mesta i za četvoro.",
      "A suite for those who like a bit of comfort. A big king bed, a lounge with a sofa and lots of nice little touches. There's room for four, too.",
      "Eine Suite für alle, die es sich gern schön machen. Großes Kingsize-Bett, Salon mit Sofa und viele liebevolle Details. Platz ist auch für vier.",
      "Люкс для тех, кто любит, чтобы было красиво. Большая кровать king-size, салон с диваном и много приятных мелочей. Поместятся и четверо.",
    ),
    highlights: list("king", "lounge", "robes", "ac", "tv", "minibar"),
    photos: [r.royalLounge, r.royalBed, r.royalBath],
  },
  {
    slug: "presidential-suite",
    category: "suite",
    name: l("Predsednički apartman", "Presidential Suite", "Präsidentensuite", "Президентский люкс"),
    size: 70,
    guests: 4,
    beds: beds.twoKing,
    short: l(
      "70 kvadrata, dve spavaće zone, a sauna i hrana u sobu su uračunati.",
      "70 m², two sleeping areas, with sauna and room service included.",
      "70 m², zwei Schlafbereiche, Sauna und Zimmerservice inklusive.",
      "70 м², две спальные зоны, сауна и еда в номер уже включены.",
    ),
    description: l(
      "Najveći apartman u kući posle onog sa bazenom. Dve spavaće zone sa king krevetima, veliki salon i trpezarija. Sauna i hrana u sobu su već u ceni, tako da ne morate ni o čemu da mislite.",
      "Our biggest suite after the one with the pool. Two sleeping areas with king beds, a large lounge and a dining area. Sauna and room service are already in the price, so there's nothing to think about.",
      "Nach der Suite mit Pool unsere größte. Zwei Schlafbereiche mit Kingsize-Betten, ein großer Salon und ein Essbereich. Sauna und Zimmerservice sind schon im Preis, Sie müssen sich um nichts kümmern.",
      "Самый большой люкс после того, что с бассейном. Две спальные зоны с кроватями king-size, большой салон и обеденная зона. Сауна и еда в номер уже входят в цену, так что ни о чём не надо думать.",
    ),
    highlights: list("saunaIncl", "roomServiceIncl", "dining", "lounge", "twoKing", "tv"),
    photos: [r.royalDining, r.royalBed2, r.signatureLounge],
  },
  {
    slug: "suite-private-pool",
    category: "suite",
    name: l("Apartman sa privatnim bazenom", "Suite with Private Pool", "Suite mit eigenem Pool", "Люкс с собственным бассейном"),
    size: 200,
    guests: 3,
    beds: beds.kingSofa,
    short: l(
      "200 kvadrata i bazen samo za vas. Za posebne prilike.",
      "200 m² and a pool all to yourselves. For special occasions.",
      "200 m² und ein Pool ganz für Sie allein. Für besondere Anlässe.",
      "200 м² и бассейн только для вас. Для особых случаев.",
    ),
    description: l(
      "Naš najposebniji smeštaj: 200 kvadrata sa sopstvenim bazenom, saunom i velikim salonom. Za rođendan, godišnjicu, prosidbu ili kad prosto hoćete da vas niko ne dira.",
      "Our most special place to stay: 200 m² with its own pool, sauna and a big lounge. For a birthday, an anniversary, a proposal, or when you just want to be left alone.",
      "Unsere besonderste Unterkunft: 200 m² mit eigenem Pool, Sauna und großem Salon. Für Geburtstag, Jahrestag, Heiratsantrag oder wenn Sie einfach mal Ihre Ruhe haben wollen.",
      "Наше самое особенное жильё: 200 м² со своим бассейном, сауной и большим салоном. Для дня рождения, годовщины, предложения руки и сердца или когда просто хочется, чтобы никто не беспокоил.",
    ),
    highlights: list("privatePool", "sauna", "roomService", "lounge", "king", "robes"),
    photos: [r.signatureLounge, r.signatureBed, r.signatureBath],
  },
];

export const getRoom = (slug: string) => rooms.find((room) => room.slug === slug);
