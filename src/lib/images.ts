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

const p = (name: string, sr: string, en: string): Photo => ({ src: ref(name), alt: { sr, en } });

export const photos = {
  // Wellness & spa
  sauna: p("61e084694a08c5769cdcd5fcba01997d2f257e7a-54", "Sauna u wellness centru", "Sauna in the wellness centre"),
  saunaDetail: p("000012jpg-503", "Detalj saune", "Sauna detail"),
  robe: p("000016jpg-504", "Opuštanje u bademantilu", "Relaxing in a bathrobe"),
  serum: p("000011-611", "Prirodna nega", "Natural skin care"),
  relax: p("000014jpg-597", "Zona za opuštanje", "Relaxation lounge"),
  facial: p("000022jpg-569", "Tretman lica", "Facial treatment"),

  // Dining
  courtyard: p("000006-103", "Restoran", "Restaurant"),
  restaurant: p("0812363fd30de9616488964690ce7a561b0be8fb-49", "Enterijer restorana", "Restaurant interior"),
  terraceLunch: p("ix1a1139vscojpg-501", "Ručak na terasi", "Lunch on the terrace"),
  plated: p("ix1a1586vsco-587", "Specijalitet kuće", "House speciality"),
  dinnerFish: p("ix1a1590vsco-588", "Večera", "Dinner"),
  dinnerCouple: p("ix1a1650vscojpg-589", "Večera za dvoje", "Dinner for two"),
  dessert: p("000035-514", "Desert", "Dessert"),
  tea: p("000012-3153", "Popodnevni čaj", "Afternoon tea"),
  lounge: p("belgrade-in-gold-24", "Lounge bar uz kamin", "Lounge bar by the fireplace"),
  barCouple: p("ix1a1074vscojpg-598", "Koktel u baru", "Cocktails at the bar"),
  barEvening: p("ix1a1920vsco-506", "Veče u baru", "An evening at the bar"),
  breakfastTable: p("000033-3522", "Postavljen sto", "Table setting"),

  // Events
  wedding: p("weddingjelena4-532", "Venčanje", "Wedding"),
  bride: p("rectangle3963-654", "Mlada pred ceremoniju", "Bride before the ceremony"),
  gala: p("untitled-4560-625", "Svečani prijem", "Gala reception"),
  conference: p("attic36-3155", "Konferencijska sala", "Conference hall"),
  boardroom: p("000024-1024x683-602", "Sala za sastanke", "Meeting room"),
  meeting: p("3a6791315d3e6c4fcae7772de8ba23bd15b80234-56", "Poslovni sastanak", "Business meeting"),
  party: p("chanelbelgradeday12025-164-624", "Privatna proslava", "Private celebration"),

  // People & moments
  suiteLife: p("suitelife-757", "Jutro u apartmanu", "Morning in the suite"),
  family: p("000048jpg-396", "Porodični odmor", "Family stay"),
  business: p("000027jpg-583", "Poslovni boravak", "Business stay"),
  picnic: p("000001-3304", "Piknik", "Picnic"),

  // Rooms
  bath: p("000033jpg-627", "Kupatilo sa kadom", "Bathroom with freestanding tub"),
  roomDetail: p("2-150", "Detalj sobe", "Room detail"),
  roomWide: p("44-385", "Soba", "Room"),
  view: p("tbhroyalsuiteview0010copy-302", "Pogled na grad", "City view"),
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

/** Room photo sets (placeholders). */
const room = (name: string, sr: string, en: string) => p(name, sr, en);

export const roomPhotos = {
  kingBed: room("tbhgranddeluxesuite0001copy-108", "Spavaća soba", "Bedroom"),
  kingBath: room("tbhdeluxekingbathroom3210001copy-109", "Kupatilo", "Bathroom"),
  twin: room("tbhtwindeluxeroom0001copy-111", "Soba sa dva kreveta", "Twin room"),
  twinBath: room("tbhdeluxekingbathroom0001-112", "Kupatilo", "Bathroom"),
  superior: room("tbhsuperiordeluxeroombedroom0001bcopy-376", "Prostrana soba", "Spacious room"),
  superiorBath: room("tbhdeluxekingbathroom0001-115", "Kupatilo", "Bathroom"),
  corner: room("tbhsuperiorcornerroomnolights0001copy-118", "Ugaona soba", "Corner room"),
  cornerBath: room("tbhsuperiorcornerroombathroomlights0005copy-117", "Kupatilo", "Bathroom"),
  suite: room("tbhgranddeluxesuite0001copy1-121", "Apartman", "Suite"),
  suiteLounge: room("tbhgranddeluxesuitelounge0007copy-122", "Dnevni boravak", "Living room"),
  suiteLounge2: room("tbhgranddeluxesuitelounge0007copy-126", "Dnevni boravak", "Living room"),
  cornerSuiteLounge: room("tbhcornersuitelounge0001copy-377", "Salon apartmana", "Suite lounge"),
  cornerSuiteBath: room("tbhcornerdeluxesuitebathroom0001v2-378", "Kupatilo apartmana", "Suite bathroom"),
  shower: room("tbhgranddeluxesuitebathroomshower0001copy-379", "Tuš kabina", "Walk-in shower"),
  signatureBed: room("tbhbristolsuitebedroom0002copy-127", "Spavaća soba apartmana", "Suite bedroom"),
  signatureLounge: room("tbhbristolsuitelounge0002copy-128", "Salon", "Lounge"),
  signatureBath: room("tbhbristolsuitebathroom0003-129", "Kupatilo", "Bathroom"),
  royalLounge: room("tbhroyalsuiteloungeroom0001flame1copy-130", "Salon sa kaminom", "Lounge with fireplace"),
  royalDining: room("tbhroyalsuitediningarea0001copy-132", "Trpezarija", "Dining area"),
  royalBed: room("tbhroyalsuitebedroomoption0001copy-381", "Spavaća soba", "Bedroom"),
  royalBath: room("tbhroyalsuitebathroom0001copy-131", "Kupatilo", "Bathroom"),
  royalBed2: room("tbhroyalsuitebedroom0001acopy-146", "Spavaća soba", "Bedroom"),
  deluxeBed: room("tbhdeluxekingbedroom0001copy-384", "Spavaća soba", "Bedroom"),
  deluxeBath: room("tbhdeluxekingbathroom3210001copy-382", "Kupatilo", "Bathroom"),
} satisfies Record<string, Photo>;
