import type { L10n } from "./i18n";

/**
 * Every photo on the site is registered here, so swapping in the real Bali photos
 * is a one-file change: put files in /public/images/... and replace `src` values
 * (e.g. src: "/images/spa/pool.jpg").
 *
 * TEMPORARY: the current photos are hot-linked placeholders from the reference
 * site and must be replaced before launch (see PLACEHOLDER_MODE in site.ts).
 */
export type Photo = { src: string; alt: L10n };

/** Remote placeholders are already optimised webp; local photos go through next/image. */
export const isRemote = (photo: Photo) => photo.src.startsWith("http");

const ref = (name: string) => `https://assets.the-bristol.com/1920/${name}.webp`;

const p = (name: string, sr: string, en: string, de: string, ru: string): Photo => ({
  src: ref(name),
  alt: { sr, en, de, ru },
});

export const photos = {
  // Wellness & spa
  sauna: p("61e084694a08c5769cdcd5fcba01997d2f257e7a-54", "Sauna u wellness centru", "Sauna in the wellness centre", "Sauna im Wellnessbereich", "Сауна в спа-центре"),
  saunaDetail: p("000012jpg-503", "Detalj saune", "Sauna detail", "Sauna", "Сауна"),
  robe: p("000016jpg-504", "Opuštanje u bademantilu", "Relaxing in a bathrobe", "Entspannen im Bademantel", "Отдых в халате"),
  serum: p("000011-611", "Prirodna nega", "Natural skin care", "Natürliche Pflege", "Натуральный уход"),
  relax: p("000014jpg-597", "Zona za opuštanje", "Relaxation lounge", "Ruhebereich", "Зона отдыха"),
  facial: p("000022jpg-569", "Tretman lica", "Facial treatment", "Gesichtsbehandlung", "Уход за лицом"),

  // Dining
  courtyard: p("000006-103", "Restoran", "Restaurant", "Restaurant", "Ресторан"),
  restaurant: p("0812363fd30de9616488964690ce7a561b0be8fb-49", "Enterijer restorana", "Restaurant interior", "Im Restaurant", "Зал ресторана"),
  terraceLunch: p("ix1a1139vscojpg-501", "Ručak na terasi", "Lunch on the terrace", "Mittagessen auf der Terrasse", "Обед на террасе"),
  plated: p("ix1a1586vsco-587", "Specijalitet kuće", "House speciality", "Spezialität des Hauses", "Фирменное блюдо"),
  dinnerFish: p("ix1a1590vsco-588", "Večera", "Dinner", "Abendessen", "Ужин"),
  dinnerCouple: p("ix1a1650vscojpg-589", "Večera za dvoje", "Dinner for two", "Abendessen zu zweit", "Ужин на двоих"),
  dessert: p("000035-514", "Desert", "Dessert", "Dessert", "Десерт"),
  tea: p("000012-3153", "Popodnevni čaj", "Afternoon tea", "Nachmittagstee", "Послеобеденный чай"),
  lounge: p("belgrade-in-gold-24", "Lounge bar uz kamin", "Lounge bar by the fireplace", "Lounge am Kamin", "Лаунж у камина"),
  barCouple: p("ix1a1074vscojpg-598", "Koktel u baru", "Cocktails at the bar", "Cocktails an der Bar", "Коктейли в баре"),
  barEvening: p("ix1a1920vsco-506", "Veče u baru", "An evening at the bar", "Abend an der Bar", "Вечер в баре"),
  breakfastTable: p("000033-3522", "Postavljen sto", "Table setting", "Gedeckter Tisch", "Сервированный стол"),

  // Events
  wedding: p("weddingjelena4-532", "Venčanje", "Wedding", "Hochzeit", "Свадьба"),
  bride: p("rectangle3963-654", "Mlada pred ceremoniju", "Bride before the ceremony", "Braut vor der Trauung", "Невеста перед церемонией"),
  gala: p("untitled-4560-625", "Svečani prijem", "Gala reception", "Empfang", "Праздничный приём"),
  conference: p("attic36-3155", "Konferencijska sala", "Conference hall", "Konferenzsaal", "Конференц-зал"),
  boardroom: p("000024-1024x683-602", "Sala za sastanke", "Meeting room", "Besprechungsraum", "Переговорная"),
  meeting: p("3a6791315d3e6c4fcae7772de8ba23bd15b80234-56", "Poslovni sastanak", "Business meeting", "Geschäftstreffen", "Деловая встреча"),
  party: p("chanelbelgradeday12025-164-624", "Privatna proslava", "Private celebration", "Private Feier", "Частный праздник"),

  // People & moments
  suiteLife: p("suitelife-757", "Jutro u apartmanu", "Morning in the suite", "Morgen in der Suite", "Утро в люксе"),
  family: p("000048jpg-396", "Porodični odmor", "Family stay", "Familienurlaub", "Семейный отдых"),
  business: p("000027jpg-583", "Poslovni boravak", "Business stay", "Geschäftsreise", "Деловая поездка"),
  picnic: p("000001-3304", "Piknik", "Picnic", "Picknick", "Пикник"),

  // Rooms
  bath: p("000033jpg-627", "Kupatilo sa kadom", "Bathroom with freestanding tub", "Bad mit Badewanne", "Ванная с ванной"),
  roomDetail: p("2-150", "Detalj sobe", "Room detail", "Zimmerdetail", "Интерьер номера"),
  roomWide: p("44-385", "Soba", "Room", "Zimmer", "Номер"),
  view: p("tbhroyalsuiteview0010copy-302", "Pogled na grad", "City view", "Blick auf die Stadt", "Вид на город"),
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

/** Room photo sets (placeholders). */
const room = p;

export const roomPhotos = {
  kingBed: room("tbhgranddeluxesuite0001copy-108", "Spavaća soba", "Bedroom", "Schlafzimmer", "Спальня"),
  kingBath: room("tbhdeluxekingbathroom3210001copy-109", "Kupatilo", "Bathroom", "Bad", "Ванная"),
  twin: room("tbhtwindeluxeroom0001copy-111", "Soba sa dva kreveta", "Twin room", "Zweibettzimmer", "Номер с двумя кроватями"),
  twinBath: room("tbhdeluxekingbathroom0001-112", "Kupatilo", "Bathroom", "Bad", "Ванная"),
  superior: room("tbhsuperiordeluxeroombedroom0001bcopy-376", "Prostrana soba", "Spacious room", "Geräumiges Zimmer", "Просторный номер"),
  superiorBath: room("tbhdeluxekingbathroom0001-115", "Kupatilo", "Bathroom", "Bad", "Ванная"),
  corner: room("tbhsuperiorcornerroomnolights0001copy-118", "Ugaona soba", "Corner room", "Eckzimmer", "Угловой номер"),
  cornerBath: room("tbhsuperiorcornerroombathroomlights0005copy-117", "Kupatilo", "Bathroom", "Bad", "Ванная"),
  suite: room("tbhgranddeluxesuite0001copy1-121", "Apartman", "Suite", "Suite", "Люкс"),
  suiteLounge: room("tbhgranddeluxesuitelounge0007copy-122", "Dnevni boravak", "Living room", "Wohnbereich", "Гостиная"),
  suiteLounge2: room("tbhgranddeluxesuitelounge0007copy-126", "Dnevni boravak", "Living room", "Wohnbereich", "Гостиная"),
  cornerSuiteLounge: room("tbhcornersuitelounge0001copy-377", "Salon apartmana", "Suite lounge", "Salon der Suite", "Салон люкса"),
  cornerSuiteBath: room("tbhcornerdeluxesuitebathroom0001v2-378", "Kupatilo apartmana", "Suite bathroom", "Bad der Suite", "Ванная люкса"),
  shower: room("tbhgranddeluxesuitebathroomshower0001copy-379", "Tuš kabina", "Walk-in shower", "Dusche", "Душ"),
  signatureBed: room("tbhbristolsuitebedroom0002copy-127", "Spavaća soba apartmana", "Suite bedroom", "Schlafzimmer der Suite", "Спальня люкса"),
  signatureLounge: room("tbhbristolsuitelounge0002copy-128", "Salon", "Lounge", "Salon", "Салон"),
  signatureBath: room("tbhbristolsuitebathroom0003-129", "Kupatilo", "Bathroom", "Bad", "Ванная"),
  royalLounge: room("tbhroyalsuiteloungeroom0001flame1copy-130", "Salon sa kaminom", "Lounge with fireplace", "Salon mit Kamin", "Салон с камином"),
  royalDining: room("tbhroyalsuitediningarea0001copy-132", "Trpezarija", "Dining area", "Essbereich", "Столовая"),
  royalBed: room("tbhroyalsuitebedroomoption0001copy-381", "Spavaća soba", "Bedroom", "Schlafzimmer", "Спальня"),
  royalBath: room("tbhroyalsuitebathroom0001copy-131", "Kupatilo", "Bathroom", "Bad", "Ванная"),
  royalBed2: room("tbhroyalsuitebedroom0001acopy-146", "Spavaća soba", "Bedroom", "Schlafzimmer", "Спальня"),
  deluxeBed: room("tbhdeluxekingbedroom0001copy-384", "Spavaća soba", "Bedroom", "Schlafzimmer", "Спальня"),
  deluxeBath: room("tbhdeluxekingbathroom3210001copy-382", "Kupatilo", "Bathroom", "Bad", "Ванная"),
} satisfies Record<string, Photo>;
