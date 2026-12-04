import type { L10n } from "./i18n";

/**
 * Every photo on the site is registered here. Files live in /public/images and
 * are exported from the corrected originals with scripts/export_web.py.
 */
export type Photo = { src: string; alt: L10n };

/** Remote images skip next/image optimisation; local photos are optimised. */
export const isRemote = (photo: Photo) => photo.src.startsWith("http");

/** Image quality for next/image (must be listed in next.config images.qualities). */
export const PHOTO_QUALITY = 90;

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
  lobby3: p("hotel/lobi-3", "Lobi i recepcija", "Lobby and reception", "Lobby und Rezeption", "Лобби и ресепшен"),
  lobby4: p("hotel/lobi-4", "Detalj lobija", "Lobby detail", "Detail der Lobby", "Деталь лобби"),
  lobby5: p("hotel/lobi-5", "Salon u lobiju", "Lobby lounge", "Lounge in der Lobby", "Гостиная в лобби"),
  lobby6: p("hotel/lobi-6", "Lobi", "Lobby", "Lobby", "Лобби"),
  ship: p("hotel/jedrenjak", "Maketa jedrenjaka u lobiju", "Model sailing ship in the lobby", "Segelschiffmodell in der Lobby", "Модель парусника в лобби"),
  ship2: p("hotel/jedrenjak-2", "Detalj enterijera", "Interior detail", "Detail des Interieurs", "Деталь интерьера"),
  hall3: p("hotel/hodnik-3", "Hodnik", "Hallway", "Flur", "Коридор"),
  hall4: p("hotel/hodnik-4", "Hodnik", "Hallway", "Flur", "Коридор"),
  hall5: p("hotel/hodnik-5", "Hodnik", "Hallway", "Flur", "Коридор"),
  hall6: p("hotel/hodnik-6", "Hodnik", "Hallway", "Flur", "Коридор"),
  hall7: p("hotel/hodnik-7", "Hodnik", "Hallway", "Flur", "Коридор"),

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

/** Photo n (1-based) of an interior exported as sobe/<id>-<n>.jpg; alt = the interior's name. */
export const interiorPhoto = (id: string, n: number, name: L10n): Photo => ({
  src: `/images/sobe/${id}-${n}.jpg`,
  alt: name,
});

const bath = (path: string) =>
  p(`sobe/${path}`, "Kupatilo", "Bathroom", "Badezimmer", "Ванная комната");

export const bathrooms = [bath("kupatilo"), bath("kupatilo-mozaik"), bath("kupatilo-2"), bath("kupatilo-3")];
