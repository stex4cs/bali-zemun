import type { L10n } from "@/lib/i18n";
import { roomPhotos as r, type Photo } from "@/lib/images";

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
    name: { sr: "Standardna dvokrevetna soba", en: "Standard Double Room" },
    size: 25,
    guests: 2,
    beds: { sr: "Bračni krevet", en: "Queen bed" },
    short: {
      sr: "Topla, mirna soba za dvoje sa svim što vam treba za odmor posle dana u gradu.",
      en: "A warm, quiet room for two with everything you need after a day in the city.",
    },
    description: {
      sr: "Standardna dvokrevetna soba je savršen izbor za parove i poslovne goste. Klimatizovana, sa udobnim bračnim krevetom, radnim stolom i kupatilom sa tušem, pruža mir i komfor nadomak aerodroma i centra Beograda.",
      en: "The Standard Double Room is a perfect choice for couples and business travellers. Air-conditioned, with a comfortable queen bed, a work desk and a bathroom with shower, it offers calm and comfort close to the airport and central Belgrade.",
    },
    highlights: {
      sr: ["Klima uređaj", "TV ravnog ekrana", "Mini-bar", "Sef", "Radni sto", "Besplatan Wi-Fi"],
      en: ["Air conditioning", "Flat-screen TV", "Minibar", "In-room safe", "Work desk", "Free Wi-Fi"],
    },
    photos: [r.superior, r.superiorBath, r.twin],
  },
  {
    slug: "double-with-sauna",
    category: "room",
    name: { sr: "Dvokrevetna soba sa saunom", en: "Double Room with Sauna" },
    size: 25,
    guests: 2,
    beds: { sr: "Bračni krevet", en: "Queen bed" },
    short: {
      sr: "Privatna sauna u sobi — wellness ritual samo za vas dvoje.",
      en: "A private in-room sauna — a wellness ritual just for the two of you.",
    },
    description: {
      sr: "Soba sa sopstvenom saunom za goste koji žele wellness iskustvo bez napuštanja sobe. Posle saune vas čekaju meki bademantili, papuče i bračni krevet za potpuno opuštanje.",
      en: "A room with its own sauna for guests who want a wellness experience without leaving the room. After the sauna, soft bathrobes, slippers and a queen bed await for complete relaxation.",
    },
    highlights: {
      sr: ["Privatna sauna", "Bademantili i papuče", "Klima uređaj", "TV ravnog ekrana", "Mini-bar", "Besplatan Wi-Fi"],
      en: ["Private sauna", "Bathrobes & slippers", "Air conditioning", "Flat-screen TV", "Minibar", "Free Wi-Fi"],
    },
    photos: [r.corner, r.cornerBath, r.kingBath],
  },
  {
    slug: "triple",
    category: "room",
    name: { sr: "Trokrevetna soba", en: "Triple Room" },
    size: 30,
    guests: 3,
    beds: { sr: "Bračni krevet + sofa na razvlačenje", en: "Queen bed + sofa bed" },
    short: {
      sr: "Prostrana soba za troje — idealna za prijatelje ili porodicu sa detetom.",
      en: "A spacious room for three — ideal for friends or a family with a child.",
    },
    description: {
      sr: "Trokrevetna soba od 30 m² nudi bračni krevet i sofu na razvlačenje, dovoljno prostora za odmor i kupatilo sa tušem. Odličan izbor za porodice i manje grupe.",
      en: "At 30 m², the Triple Room offers a queen bed and a sofa bed, plenty of space to unwind and a bathroom with shower. A great choice for families and small groups.",
    },
    highlights: {
      sr: ["Sofa na razvlačenje", "Klima uređaj", "TV ravnog ekrana", "Mini-bar", "Sef", "Besplatan Wi-Fi"],
      en: ["Sofa bed", "Air conditioning", "Flat-screen TV", "Minibar", "In-room safe", "Free Wi-Fi"],
    },
    photos: [r.twin, r.twinBath, r.deluxeBed],
  },
  {
    slug: "deluxe-quadruple",
    category: "room",
    name: { sr: "Deluxe četvorokrevetna soba", en: "Deluxe Quadruple Room" },
    size: 45,
    guests: 4,
    beds: { sr: "Bračni kreveti + sofa", en: "Queen beds + sofa bed" },
    short: {
      sr: "45 m² za celu porodicu, sa dovoljno mesta za igru i odmor.",
      en: "45 m² for the whole family, with room to play and to rest.",
    },
    description: {
      sr: "Deluxe četvorokrevetna soba je napravljena za porodice: prostrana, svetla i udobna, sa više ležajeva i dodatnim toaletom. Deca do 5 godina borave besplatno u krevecu.",
      en: "The Deluxe Quadruple Room is made for families: spacious, bright and comfortable, with several beds and an additional toilet. Children up to 5 stay free in a cot.",
    },
    highlights: {
      sr: ["Dodatni toalet", "Sofa na razvlačenje", "Klima uređaj", "TV ravnog ekrana", "Mini-bar", "Krevetac na zahtev"],
      en: ["Additional toilet", "Sofa bed", "Air conditioning", "Flat-screen TV", "Minibar", "Cot on request"],
    },
    photos: [r.deluxeBed, r.deluxeBath, r.suiteLounge],
  },
  {
    slug: "premium-quadruple",
    category: "room",
    name: { sr: "Premium četvorokrevetna soba", en: "Premium Quadruple Room" },
    size: 45,
    guests: 4,
    beds: { sr: "King + bračni krevet + sofa", en: "King + queen bed + sofa bed" },
    short: {
      sr: "Premium komfor za četvoro, sa king krevetom i odvojenim prostorom za sedenje.",
      en: "Premium comfort for four, with a king bed and a separate seating area.",
    },
    description: {
      sr: "Premium četvorokrevetna soba spaja prostranost i eleganciju: king krevet, dodatni bračni krevet, sofa i zona za sedenje. Savršena za porodice i prijatelje koji putuju zajedno.",
      en: "The Premium Quadruple Room combines space and elegance: a king bed, an additional queen bed, a sofa and a seating area. Perfect for families and friends travelling together.",
    },
    highlights: {
      sr: ["King krevet", "Zona za sedenje", "Dodatni toalet", "Klima uređaj", "TV ravnog ekrana", "Mini-bar"],
      en: ["King bed", "Seating area", "Additional toilet", "Air conditioning", "Flat-screen TV", "Minibar"],
    },
    photos: [r.kingBed, r.kingBath, r.suiteLounge2],
  },
  {
    slug: "junior-suite-spa",
    category: "suite",
    name: { sr: "Junior apartman sa spa pristupom", en: "Junior Suite with Private Spa Access" },
    size: 35,
    guests: 2,
    beds: { sr: "Bračni krevet", en: "Queen bed" },
    short: {
      sr: "Romantični junior apartman sa privatnim pristupom spa zoni.",
      en: "A romantic junior suite with private access to the spa.",
    },
    description: {
      sr: "Junior apartman sa privatnim pristupom spa zoni stvoren je za parove. Uživajte u miru apartmana, a zatim u privatnom terminu bazena, saune i đakuzija — bez gužve, samo za vas.",
      en: "The Junior Suite with Private Spa Access is created for couples. Enjoy the calm of the suite, followed by a private session in the pool, sauna and jacuzzi — no crowds, just the two of you.",
    },
    highlights: {
      sr: ["Privatni spa pristup", "Bademantili i papuče", "Klima uređaj", "TV ravnog ekrana", "Mini-bar", "Besplatan Wi-Fi"],
      en: ["Private spa access", "Bathrobes & slippers", "Air conditioning", "Flat-screen TV", "Minibar", "Free Wi-Fi"],
    },
    photos: [r.suite, r.cornerSuiteBath, r.cornerSuiteLounge],
  },
  {
    slug: "suite-spa",
    category: "suite",
    name: { sr: "Apartman sa spa pristupom", en: "Suite with Private Spa Access" },
    size: 50,
    guests: 3,
    beds: { sr: "Bračni krevet + sofa", en: "Queen bed + sofa bed" },
    short: {
      sr: "50 m² elegancije i privatna wellness zona na dohvat ruke.",
      en: "50 m² of elegance with a private wellness area at hand.",
    },
    description: {
      sr: "Prostrani apartman sa odvojenim dnevnim boravkom i privatnim pristupom spa zoni. Idealan za duži boravak, proslavu godišnjice ili vikend potpunog opuštanja.",
      en: "A spacious suite with a separate living room and private access to the spa. Ideal for longer stays, anniversaries or a weekend of complete relaxation.",
    },
    highlights: {
      sr: ["Privatni spa pristup", "Dnevni boravak", "Bademantili i papuče", "Klima uređaj", "TV ravnog ekrana", "Mini-bar"],
      en: ["Private spa access", "Living room", "Bathrobes & slippers", "Air conditioning", "Flat-screen TV", "Minibar"],
    },
    photos: [r.cornerSuiteLounge, r.signatureBed, r.shower],
  },
  {
    slug: "royal-suite",
    category: "suite",
    name: { sr: "Royal apartman", en: "Royal Suite" },
    size: 37,
    guests: 4,
    beds: { sr: "King krevet + sofa", en: "King bed + sofa bed" },
    short: {
      sr: "Raskošan apartman sa king krevetom i salonom za opuštene večeri.",
      en: "A lavish suite with a king bed and a lounge for unhurried evenings.",
    },
    description: {
      sr: "Royal apartman je spoj raskoši i topline: king krevet, salon sa sofom i pažljivo odabrani detalji. Za goste koji od boravka očekuju nešto više.",
      en: "The Royal Suite blends opulence and warmth: a king bed, a lounge with sofa and carefully chosen details. For guests who expect a little more from their stay.",
    },
    highlights: {
      sr: ["King krevet", "Salon", "Bademantili i papuče", "Klima uređaj", "TV ravnog ekrana", "Mini-bar"],
      en: ["King bed", "Lounge", "Bathrobes & slippers", "Air conditioning", "Flat-screen TV", "Minibar"],
    },
    photos: [r.royalLounge, r.royalBed, r.royalBath],
  },
  {
    slug: "presidential-suite",
    category: "suite",
    name: { sr: "Predsednički apartman", en: "Presidential Suite" },
    size: 70,
    guests: 4,
    beds: { sr: "2 king kreveta", en: "2 king beds" },
    short: {
      sr: "70 m², dve spavaće zone i sauna — vrhunac komfora u Bali Colosseumu.",
      en: "70 m², two sleeping areas and a sauna — the height of comfort at Bali Colosseum.",
    },
    description: {
      sr: "Predsednički apartman od 70 m² nudi dve spavaće zone sa king krevetima, prostrani salon i trpezariju. Sauna i room service su uključeni, za boravak bez ijedne brige.",
      en: "The 70 m² Presidential Suite offers two sleeping areas with king beds, a spacious lounge and a dining area. Sauna and room service are included, for a completely carefree stay.",
    },
    highlights: {
      sr: ["Sauna uključena", "Room service uključen", "Trpezarija", "Salon", "2 king kreveta", "TV ravnog ekrana"],
      en: ["Sauna included", "Room service included", "Dining area", "Lounge", "2 king beds", "Flat-screen TV"],
    },
    photos: [r.royalDining, r.royalBed2, r.signatureLounge],
  },
  {
    slug: "suite-private-pool",
    category: "suite",
    name: { sr: "Apartman sa privatnim bazenom", en: "Suite with Private Pool" },
    size: 200,
    guests: 3,
    beds: { sr: "King krevet + sofa", en: "King bed + sofa bed" },
    short: {
      sr: "200 m² privatnosti sa sopstvenim bazenom. Jedinstven u Beogradu.",
      en: "200 m² of privacy with your own pool. One of a kind in Belgrade.",
    },
    description: {
      sr: "Naš najekskluzivniji smeštaj: 200 m² sa privatnim bazenom, saunom i prostranim salonom. Za posebne prilike, proslave i goste koji žele potpunu privatnost.",
      en: "Our most exclusive accommodation: 200 m² with a private pool, sauna and a spacious lounge. For special occasions, celebrations and guests who want complete privacy.",
    },
    highlights: {
      sr: ["Privatni bazen", "Sauna", "Room service", "Salon", "King krevet", "Bademantili i papuče"],
      en: ["Private pool", "Sauna", "Room service", "Lounge", "King bed", "Bathrobes & slippers"],
    },
    photos: [r.signatureLounge, r.signatureBed, r.signatureBath],
  },
];

export const getRoom = (slug: string) => rooms.find((room) => room.slug === slug);
