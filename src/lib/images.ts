import type { L10n } from "./i18n";

/**
 * Every photo on the site is registered here. Files live in /public/images and
 * are exported from the corrected originals with scripts/export_web.py.
 */
export type Photo = { src: string; alt: L10n };

/** Remote images skip next/image optimisation; local photos are optimised. */
export const isRemote = (photo: Photo) => photo.src.startsWith("http");

const p = (path: string, sr: string, en: string, de: string, ru: string): Photo => ({
  src: `/images/${path}.jpg`,
  alt: { sr, en, de, ru },
});

export const photos = {
  // Hotel
  facade: p("hotel/fasada", "Hotel Bali Colosseum spolja", "Bali Colosseum Hotel from outside", "Das Bali Colosseum von außen", "Отель Bali Colosseum снаружи"),
  lobby: p("hotel/lobi", "Lobi hotela", "Hotel lobby", "Hotellobby", "Лобби отеля"),
  lobby2: p("hotel/lobi-2", "Lobi sa maketom broda", "Lobby with a model ship", "Lobby mit Schiffsmodell", "Лобби с моделью корабля"),
  reception: p("hotel/recepcija", "Recepcija", "Reception", "Rezeption", "Ресепшен"),
  hall: p("hotel/hodnik", "Hodnik sa zlatnim zidovima", "Hallway with golden walls", "Flur mit goldenen Wänden", "Коридор с золотыми стенами"),
  hall2: p("hotel/hodnik-2", "Hodnik", "Hallway", "Flur", "Коридор"),

  // Pool with the sky ceiling
  pool: p("wellness/bazen", "Zatvoreni grejani bazen", "Heated indoor pool", "Beheiztes Hallenbad", "Крытый бассейн с подогревом"),
  poolWaterfall: p("wellness/bazen-slap", "Bazen sa slapom na zidu", "Pool with a waterfall mural", "Pool mit Wasserfall-Wandbild", "Бассейн с водопадом на стене"),
  poolLoungers: p("wellness/bazen-lezaljke", "Ležaljke pored bazena", "Loungers by the pool", "Liegen am Pool", "Шезлонги у бассейна"),
  poolPalm: p("wellness/bazen-palma", "Kutak za odmor kod bazena", "Relaxation corner by the pool", "Ruhebereich am Pool", "Зона отдыха у бассейна"),
  poolLounge: p("wellness/bazen-lounge", "Zona za odmor", "Lounge area", "Ruhezone", "Зона отдыха"),

  // Cave pool
  cave: p("wellness/pecina", "Bazen u pećini", "The cave pool", "Der Höhlenpool", "Бассейн-пещера"),
  cave2: p("wellness/pecina-2", "Pećina sa bazenom i ležaljkama", "Cave pool with loungers", "Höhlenpool mit Liegen", "Пещера с бассейном и шезлонгами"),
  caveWater: p("wellness/pecina-bazen", "Voda u pećini", "Water in the cave", "Wasser in der Höhle", "Вода в пещере"),
  caveWater2: p("wellness/pecina-bazen-2", "Bazen u pećini", "Cave pool", "Höhlenpool", "Бассейн в пещере"),
  caveJacuzzi: p("wellness/pecina-djakuzi", "Đakuzi u pećini", "Jacuzzi in the cave", "Whirlpool in der Höhle", "Джакузи в пещере"),
  caveLounge: p("wellness/pecina-lounge", "Odmor u pećini", "Relaxing in the cave", "Entspannen in der Höhle", "Отдых в пещере"),
  spaEntrance: p("wellness/spa-ulaz", "Ulaz u spa centar", "Spa entrance", "Eingang zum Spa", "Вход в спа"),

  // Gym
  ring: p("teretana/ring", "Bokserski ring u teretani", "Boxing ring in the gym", "Boxring im Fitnessraum", "Боксёрский ринг в зале"),
  ringAbove: p("teretana/ring-odozgo", "Ring viđen sa galerije", "The ring seen from the gallery", "Der Ring von der Galerie aus", "Ринг с галереи"),
  punchBag: p("teretana/dzak", "Džak i ring", "Punch bag and ring", "Sandsack und Ring", "Груша и ринг"),
  ring2: p("teretana/ring-2", "Teretana", "Gym", "Fitnessraum", "Тренажёрный зал"),

  // Dining
  restaurant: p("restoran/sala", "Restoran", "Restaurant", "Restaurant", "Ресторан"),
  restaurant2: p("restoran/sala-2", "Restoran sa kaminom", "Restaurant with a fireplace", "Restaurant mit Kamin", "Ресторан с камином"),
  restaurant3: p("restoran/sala-3", "Sala restorana", "Dining room", "Speisesaal", "Зал ресторана"),
  fireplace: p("restoran/kamin", "Kamin u restoranu", "Fireplace in the restaurant", "Kamin im Restaurant", "Камин в ресторане"),
  table: p("restoran/sto", "Postavljen sto", "Table set for dinner", "Gedeckter Tisch", "Сервированный стол"),
  table2: p("restoran/sto-2", "Večera u restoranu", "Dinner in the restaurant", "Abendessen im Restaurant", "Ужин в ресторане"),
  bar: p("restoran/bar", "Bar", "Bar", "Bar", "Бар"),
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

const room = (path: string, sr: string, en: string, de: string, ru: string) => p(`sobe/${path}`, sr, en, de, ru);

export const roomPhotos = {
  standard1: room("standard-1", "Dvokrevetna soba", "Double room", "Doppelzimmer", "Двухместный номер"),
  standard2: room("standard-2", "Dvokrevetna soba", "Double room", "Doppelzimmer", "Двухместный номер"),
  standard3: room("standard-3", "Dvokrevetna soba", "Double room", "Doppelzimmer", "Двухместный номер"),
  sauna1: room("sauna-1", "Soba", "Room", "Zimmer", "Номер"),
  sauna2: room("sauna-2", "Soba", "Room", "Zimmer", "Номер"),
  sauna3: room("sauna-3", "Soba", "Room", "Zimmer", "Номер"),
  triple1: room("trokrevetna-1", "Trokrevetna soba", "Triple room", "Dreibettzimmer", "Трёхместный номер"),
  triple2: room("trokrevetna-2", "Trokrevetna soba", "Triple room", "Dreibettzimmer", "Трёхместный номер"),
  triple3: room("trokrevetna-3", "Trokrevetna soba", "Triple room", "Dreibettzimmer", "Трёхместный номер"),
  deluxe1: room("deluxe-1", "Porodična soba", "Family room", "Familienzimmer", "Семейный номер"),
  deluxe2: room("deluxe-2", "Porodična soba", "Family room", "Familienzimmer", "Семейный номер"),
  deluxe3: room("deluxe-3", "Porodična soba", "Family room", "Familienzimmer", "Семейный номер"),
  premium1: room("premium-1", "Četvorokrevetna soba", "Quadruple room", "Vierbettzimmer", "Четырёхместный номер"),
  premium2: room("premium-2", "Četvorokrevetna soba", "Quadruple room", "Vierbettzimmer", "Четырёхместный номер"),
  premium3: room("premium-3", "Četvorokrevetna soba", "Quadruple room", "Vierbettzimmer", "Четырёхместный номер"),
  junior1: room("junior-1", "Junior apartman", "Junior suite", "Juniorsuite", "Джуниор-сьют"),
  junior2: room("junior-2", "Junior apartman", "Junior suite", "Juniorsuite", "Джуниор-сьют"),
  junior3: room("junior-3", "Junior apartman", "Junior suite", "Juniorsuite", "Джуниор-сьют"),
  spaSuite1: room("spa-apartman-1", "Apartman sa saunom i đakuzijem", "Suite with sauna and jacuzzi", "Suite mit Sauna und Whirlpool", "Люкс с сауной и джакузи"),
  spaSuite2: room("spa-apartman-2", "Đakuzi u apartmanu", "Jacuzzi in the suite", "Whirlpool in der Suite", "Джакузи в люксе"),
  spaSuite3: room("spa-apartman-3", "Apartman sa saunom", "Suite with sauna", "Suite mit Sauna", "Люкс с сауной"),
  royal1: room("royal-1", "Zlatni apartman", "Golden suite", "Goldene Suite", "Золотой люкс"),
  royal2: room("royal-2", "Zlatni apartman", "Golden suite", "Goldene Suite", "Золотой люкс"),
  royal3: room("royal-3", "Zlatni apartman", "Golden suite", "Goldene Suite", "Золотой люкс"),
  presidential1: room("predsednicki-1", "Apartman sa krevetom sa baldahinom", "Suite with a four-poster bed", "Suite mit Himmelbett", "Люкс с кроватью с балдахином"),
  presidential2: room("predsednicki-2", "Predsednički apartman", "Presidential suite", "Präsidentensuite", "Президентский люкс"),
  presidential3: room("predsednicki-3", "Predsednički apartman", "Presidential suite", "Präsidentensuite", "Президентский люкс"),
  white1: room("beli-apartman-1", "Beli apartman", "White suite", "Weiße Suite", "Белый люкс"),
  white2: room("beli-apartman-2", "Beli apartman", "White suite", "Weiße Suite", "Белый люкс"),
  white3: room("beli-apartman-3", "Beli apartman", "White suite", "Weiße Suite", "Белый люкс"),
  red: room("crvena", "Soba sa okruglim krevetom", "Room with a round bed", "Zimmer mit rundem Bett", "Номер с круглой кроватью"),
  blue: room("plava", "Plava soba", "Blue room", "Blaues Zimmer", "Синий номер"),
  burgundy: room("bordo", "Soba sa okruglim krevetom", "Room with a round bed", "Zimmer mit rundem Bett", "Номер с круглой кроватью"),
  green: room("zelena", "Soba sa dva kreveta", "Twin room", "Zweibettzimmer", "Номер с двумя кроватями"),
  olive: room("maslinasta", "Soba", "Room", "Zimmer", "Номер"),
  grey: room("siva", "Soba", "Room", "Zimmer", "Номер"),
  painted: room("oslikana", "Soba sa oslikanim zidovima", "Room with painted walls", "Zimmer mit bemalten Wänden", "Номер с расписными стенами"),
  lilac: room("ljubicasta", "Soba sa uzglavljem u obliku srca", "Room with a heart-shaped headboard", "Zimmer mit Herz-Kopfteil", "Номер с изголовьем в форме сердца"),
  single: room("singl", "Soba sa dva singl kreveta", "Room with two single beds", "Zimmer mit zwei Einzelbetten", "Номер с двумя односпальными кроватями"),
  blackWhite: room("belo-crna", "Soba", "Room", "Zimmer", "Номер"),
  blackGold: room("crno-zlatna", "Soba", "Room", "Zimmer", "Номер"),
  goldWhite: room("zlatno-bela", "Soba", "Room", "Zimmer", "Номер"),
  studio: room("studio-kuhinja", "Apartman sa kuhinjom", "Apartment with a kitchen", "Apartment mit Küche", "Апартаменты с кухней"),
  silver: room("srebrna", "Srebrna soba", "Silver room", "Silbernes Zimmer", "Серебряный номер"),
  bathroom: room("kupatilo", "Kupatilo", "Bathroom", "Bad", "Ванная"),
  bathroomMosaic: room("kupatilo-mozaik", "Kupatilo sa mozaikom", "Mosaic bathroom", "Bad mit Mosaik", "Ванная с мозаикой"),
} satisfies Record<string, Photo>;
