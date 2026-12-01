import type { L10n } from "@/lib/i18n";
import type { RouteKey } from "@/lib/routes";

const l = (sr: string, en: string): L10n => ({ sr, en });

export const nav: { key: RouteKey; label: L10n }[] = [
  { key: "rooms", label: l("Sobe i apartmani", "Rooms & Suites") },
  { key: "wellness", label: l("Wellness & Spa", "Wellness & Spa") },
  { key: "dining", label: l("Restoran i bar", "Dining") },
  { key: "events", label: l("Događaji", "Events") },
  { key: "offers", label: l("Ponude", "Offers") },
  { key: "gallery", label: l("Galerija", "Gallery") },
  { key: "contact", label: l("Kontakt", "Contact") },
];

export const ui = {
  book: l("Rezerviši", "Book now"),
  bookStay: l("Rezervišite boravak", "Book your stay"),
  checkAvailability: l("Proveri dostupnost", "Check availability"),
  checkIn: l("Dolazak", "Check-in"),
  checkOut: l("Odlazak", "Check-out"),
  adults: l("Odrasli", "Adults"),
  children: l("Deca", "Children"),
  guests: l("Gosti", "Guests"),
  details: l("Detalji", "Details"),
  discoverMore: l("Saznajte više", "Discover more"),
  enquire: l("Pošaljite upit", "Send an enquiry"),
  viewAllRooms: l("Sve sobe i apartmani", "View all rooms"),
  viewGallery: l("Pogledajte galeriju", "View gallery"),
  all: l("Sve", "All"),
  rooms: l("Sobe", "Rooms"),
  suites: l("Apartmani", "Suites"),
  guestsCount: l("gosta", "guests"),
  upTo: l("do", "up to"),
  menu: l("Meni", "Menu"),
  close: l("Zatvori", "Close"),
  previous: l("Prethodno", "Previous"),
  next: l("Sledeće", "Next"),
  includes: l("Ponuda uključuje", "Package includes"),
  roomFeatures: l("U sobi", "In the room"),
  otherRooms: l("Ostale sobe i apartmani", "Other rooms & suites"),
  size: l("Površina", "Size"),
  beds: l("Kreveti", "Beds"),
  getDirections: l("Putanja do hotela", "Get directions"),
  callUs: l("Pozovite nas", "Call us"),
  writeUs: l("Pišite nam", "Write to us"),
  address: l("Adresa", "Address"),
  phone: l("Telefon", "Phone"),
  email: l("E-mail", "E-mail"),
  reception: l("Recepcija 24/7", "24/7 reception"),
  skipToContent: l("Preskoči na sadržaj", "Skip to content"),
  backHome: l("Nazad na početnu", "Back to home page"),
  notFoundTitle: l("Stranica nije pronađena", "Page not found"),
  notFoundText: l(
    "Stranica koju tražite ne postoji ili je premeštena.",
    "The page you are looking for doesn't exist or has moved.",
  ),
  bookingNote: l(
    "Rezervacija se otvara u novom prozoru.",
    "Booking opens in a new window.",
  ),
};

export const footer = {
  tagline: l(
    "Wellness i spa hotel u Zemunu — mir, toplina i pažnja nadomak Beograda.",
    "A wellness and spa hotel in Zemun — calm, warmth and attention on the edge of Belgrade.",
  ),
  explore: l("Istražite", "Explore"),
  contact: l("Kontakt", "Contact"),
  info: l("Informacije", "Information"),
  checkInOut: l("Prijava od 13h · Odjava do 11h", "Check-in from 1 pm · Check-out by 11 am"),
  parking: l("Besplatan parking", "Free parking"),
  pets: l("Kućni ljubimci nisu dozvoljeni", "Pets are not allowed"),
  rights: l("Sva prava zadržana.", "All rights reserved."),
};

export const home = {
  heroTitle: l("Vaša oaza mira u Zemunu", "Your sanctuary in Zemun"),
  heroKicker: l("Wellness & Spa hotel · Beograd", "Wellness & Spa hotel · Belgrade"),
  introTitle: l("Dobrodošli u Bali Colosseum", "Welcome to Bali Colosseum"),
  introText: l(
    "Na Altini, u mirnom delu Zemuna, Bali Colosseum je wellness i spa hotel stvoren za predah od svakodnevice. Grejani unutrašnji bazen, sauna i đakuzi, prostrane sobe i apartmani sa privatnim spa sadržajima i besplatan parking čine ga idealnim za vikend odmor, poslovni boravak ili proslavu. Do aerodroma Nikola Tesla stižete za petnaestak minuta, a do centra Beograda za dvadeset.",
    "In Altina, a peaceful corner of Zemun, Bali Colosseum is a wellness and spa hotel made for a pause from everyday life. A heated indoor pool, sauna and jacuzzi, spacious rooms and suites with private spa features, and free parking make it ideal for a weekend escape, a business stay or a celebration. Nikola Tesla Airport is around fifteen minutes away, and central Belgrade about twenty.",
  ),
  stats: [
    { value: "37", label: l("soba i apartmana", "rooms & suites") },
    { value: "4★", label: l("hotel", "hotel") },
    { value: "24/7", label: l("recepcija", "reception") },
    { value: "15'", label: l("do aerodroma", "to the airport") },
  ],
  offersTitle: l("Vaš odmor počinje ovde", "Your escape starts here"),
  offersText: l(
    "Pažljivo osmišljeni paketi za opuštanje, romantiku i porodične trenutke.",
    "Thoughtfully designed packages for relaxation, romance and family moments.",
  ),
  roomsTitle: l("Sobe i apartmani", "Rooms & Suites"),
  roomsText: l(
    "Od mirnih soba za dvoje do apartmana sa privatnim bazenom — 37 jedinica za svaki povod.",
    "From quiet rooms for two to a suite with its own pool — 37 rooms and suites for every occasion.",
  ),
  wellnessTitle: l("Oaza mira", "An oasis of calm"),
  wellnessText: l(
    "Srce Bali Colosseuma je naš wellness centar: grejani unutrašnji bazen, sauna, đakuzi i masaže koje vraćaju energiju. Prepustite se toplini vode i tišini prostora u kom vreme sporije prolazi.",
    "The heart of Bali Colosseum is our wellness centre: a heated indoor pool, sauna, jacuzzi and massages that restore your energy. Surrender to the warmth of the water and the stillness of a space where time slows down.",
  ),
  diningTitle: l("Ukusi koji se pamte", "Flavours to savour"),
  diningText: l(
    "Od bogatog doručka do večere uz čašu vina — naš restoran i bar uz bazen spajaju domaće ukuse i savremenu kuhinju. Leti vas čeka i krovna terasa sa pogledom.",
    "From a generous breakfast to dinner with a glass of wine — our restaurant and poolside bar bring together local flavours and contemporary cuisine. In summer, the rooftop terrace awaits.",
  ),
  eventsTitle: l("Proslave i događaji", "Celebrations & events"),
  eventsText: l(
    "Banket sala, sala za sastanke i wellness za sve goste — idealno za venčanja, krštenja, rođendane, poslovne sastanke i team building.",
    "A banquet hall, meeting room and wellness for every guest — ideal for weddings, christenings, birthdays, business meetings and team building.",
  ),
  locationTitle: l("Zemun, na dlanu", "Zemun at your doorstep"),
  locationText: l(
    "Bali Colosseum se nalazi na Altini, na Ugrinovačkom putu — dovoljno daleko od gradske vreve da se odmorite, dovoljno blizu da za nekoliko minuta budete na zemunskom keju, Gardošu ili u centru Beograda.",
    "Bali Colosseum sits in Altina, on Ugrinovački put — far enough from the city bustle to truly rest, close enough to reach the Zemun quay, Gardoš Tower or central Belgrade in minutes.",
  ),
  distancesTitle: l("Udaljenosti", "Distances"),
  galleryTitle: l("Galerija", "Gallery"),
  ctaTitle: l("Rezervišite direktno i uživajte", "Book direct and unwind"),
  ctaText: l(
    "Pozovite recepciju ili nam pišite — rado ćemo vam pomoći da odaberete savršenu sobu.",
    "Call our reception or write to us — we'll gladly help you choose the perfect room.",
  ),
};

export const pages = {
  rooms: {
    title: l("Sobe i apartmani", "Rooms & Suites"),
    kicker: l("Smeštaj", "Stay"),
    intro: l(
      "Svaka od 37 soba i apartmana je klimatizovana, sa kupatilom, bademantilima i besplatnim Wi-Fi-jem. Izaberite mirnu sobu za dvoje, porodičnu sobu ili apartman sa privatnim spa sadržajima.",
      "Each of our 37 rooms and suites is air-conditioned, with a private bathroom, bathrobes and free Wi-Fi. Choose a quiet room for two, a family room or a suite with private spa features.",
    ),
    metaDescription: l(
      "Sobe i apartmani hotela Bali Colosseum u Zemunu: dvokrevetne, porodične sobe i apartmani sa privatnim spa pristupom, saunom i bazenom.",
      "Rooms and suites at Bali Colosseum Hotel in Zemun: double and family rooms and suites with private spa access, sauna and pool.",
    ),
  },
  wellness: {
    title: l("Wellness & Spa", "Wellness & Spa"),
    kicker: l("Oaza mira", "An oasis of calm"),
    intro: l(
      "Wellness centar Bali Colosseuma je mesto gde se telo opušta, a misli smiruju. Grejani unutrašnji bazen, sauna, đakuzi i ruke iskusnih terapeuta čekaju vas tokom cele godine — bez obzira na vreme napolju.",
      "The Bali Colosseum wellness centre is where the body relaxes and the mind quietens. A heated indoor pool, sauna, jacuzzi and the hands of experienced therapists await you all year round — whatever the weather outside.",
    ),
    features: [
      {
        title: l("Grejani unutrašnji bazen", "Heated indoor pool"),
        text: l(
          "Plivajte u toploj vodi u svako doba godine, uz ležaljke i bar uz bazen.",
          "Swim in warm water in every season, with loungers and a poolside bar.",
        ),
      },
      {
        title: l("Sauna", "Sauna"),
        text: l(
          "Tradicionalni ritual toplote koji opušta mišiće i čisti um.",
          "A traditional heat ritual that loosens muscles and clears the mind.",
        ),
      },
      {
        title: l("Đakuzi", "Jacuzzi"),
        text: l(
          "Hidromasaža toplom vodom — savršen završetak dana.",
          "A warm-water hydro-massage — the perfect end to the day.",
        ),
      },
      {
        title: l("Masaže i tretmani", "Massages & treatments"),
        text: l(
          "Opuštajuće masaže i tretmani lica i lepote, uz rezervaciju.",
          "Relaxing massages plus facial and beauty treatments, by reservation.",
        ),
      },
      {
        title: l("Fitnes", "Fitness"),
        text: l(
          "Teretana za goste koji ne preskaču trening.",
          "A gym for guests who never skip a workout.",
        ),
      },
      {
        title: l("Privatni spa", "Private spa"),
        text: l(
          "Apartmani sa privatnim spa pristupom i sobe sa sopstvenom saunom.",
          "Suites with private spa access and rooms with their own sauna.",
        ),
      },
    ],
    dayPassTitle: l("Dnevni spa za goste van hotela", "Spa day pass for non-residents"),
    dayPassText: l(
      "Ne morate da odsednete kod nas da biste uživali. Rezervišite dnevni termin za bazen, saunu i đakuzi, a masažu dodajte po želji.",
      "You don't have to stay with us to enjoy it. Book a day session for the pool, sauna and jacuzzi, and add a massage if you wish.",
    ),
    metaDescription: l(
      "Wellness & Spa centar hotela Bali Colosseum u Zemunu: grejani unutrašnji bazen, sauna, đakuzi, masaže, fitnes i dnevni spa paketi.",
      "Wellness & Spa at Bali Colosseum Hotel in Zemun: heated indoor pool, sauna, jacuzzi, massages, fitness and spa day passes.",
    ),
  },
  dining: {
    title: l("Restoran i bar", "Dining"),
    kicker: l("Ukusi koji se pamte", "Flavours to savour"),
    intro: l(
      "Hrana je deo odmora. U našem restoranu dan počinje bogatim doručkom, nastavlja se laganim ručkom i završava večerom uz izbor vina, a bar uz bazen i krovna terasa čuvaju najlepše trenutke za kraj dana.",
      "Food is part of the escape. In our restaurant the day starts with a generous breakfast, continues with a light lunch and ends with dinner and a glass of wine, while the poolside bar and rooftop terrace keep the best moments for last.",
    ),
    venues: [
      {
        title: l("Restoran", "Restaurant"),
        text: l(
          "Domaći ukusi i savremena kuhinja od sezonskih namirnica. Doručak služimo svakog jutra — kontinentalni, vegetarijanski, veganski, bez glutena i halal na zahtev.",
          "Local flavours and contemporary cuisine from seasonal ingredients. Breakfast is served every morning — continental, vegetarian, vegan, gluten-free and halal on request.",
        ),
      },
      {
        title: l("Bar uz bazen", "Poolside bar"),
        text: l(
          "Sveži sokovi, kafa, kokteli i lagani zalogaji, na korak od vode.",
          "Fresh juices, coffee, cocktails and light bites, a step away from the water.",
        ),
      },
      {
        title: l("Krovna terasa", "Rooftop terrace"),
        text: l(
          "Letnje večeri pod otvorenim nebom, uz pogled na Zemun.",
          "Summer evenings under the open sky, overlooking Zemun.",
        ),
      },
      {
        title: l("Room service", "Room service"),
        text: l(
          "Kada vam se ne izlazi iz sobe — doručak ili večera u krevetu.",
          "When you'd rather stay in — breakfast or dinner in bed.",
        ),
      },
    ],
    metaDescription: l(
      "Restoran, bar uz bazen i krovna terasa hotela Bali Colosseum u Zemunu. Doručak, ručak, večera i room service.",
      "Restaurant, poolside bar and rooftop terrace at Bali Colosseum Hotel in Zemun. Breakfast, lunch, dinner and room service.",
    ),
  },
  events: {
    title: l("Događaji i proslave", "Events & celebrations"),
    kicker: l("Trenuci vredni slavlja", "Moments worth celebrating"),
    intro: l(
      "Od intimnih porodičnih proslava do poslovnih sastanaka — naš tim brine o svakom detalju, a gosti vaše proslave mogu da uživaju i u smeštaju i wellness centru.",
      "From intimate family celebrations to business meetings — our team takes care of every detail, and your guests can also enjoy our rooms and wellness centre.",
    ),
    types: [
      {
        title: l("Venčanja", "Weddings"),
        text: l(
          "Banket sala, apartman za mladence i wellness za pripreme. Vaš dan, bez brige.",
          "A banquet hall, a bridal suite and wellness for getting ready. Your day, worry-free.",
        ),
      },
      {
        title: l("Porodične proslave", "Family celebrations"),
        text: l(
          "Krštenja, rođendani i jubileji uz meni po vašoj meri.",
          "Christenings, birthdays and anniversaries with a menu tailored to you.",
        ),
      },
      {
        title: l("Poslovni sastanci", "Business meetings"),
        text: l(
          "Sala za sastanke, Wi-Fi i kafe pauze. Blizu aerodroma i Sajma.",
          "A meeting room, Wi-Fi and coffee breaks. Close to the airport and the Fair.",
        ),
      },
      {
        title: l("Team building", "Team building"),
        text: l(
          "Radni deo dana, a zatim bazen, sauna i večera za ceo tim.",
          "Work in the morning, then the pool, sauna and dinner for the whole team.",
        ),
      },
    ],
    metaDescription: l(
      "Banket sala i sala za sastanke u hotelu Bali Colosseum, Zemun: venčanja, krštenja, rođendani, poslovni sastanci i team building.",
      "Banquet hall and meeting room at Bali Colosseum Hotel, Zemun: weddings, christenings, birthdays, business meetings and team building.",
    ),
  },
  offers: {
    title: l("Posebne ponude", "Special offers"),
    kicker: l("Ponude", "Offers"),
    intro: l(
      "Paketi koje smo osmislili za odmor, romantiku, porodicu i posao. Pošaljite upit i pripremićemo ponudu za vaše datume.",
      "Packages we have created for relaxation, romance, family and business. Send us an enquiry and we'll prepare an offer for your dates.",
    ),
    metaDescription: l(
      "Posebne ponude hotela Bali Colosseum: wellness vikend, romantični beg, dnevni spa, porodični odmor i poslovni boravak.",
      "Special offers at Bali Colosseum Hotel: wellness weekend, romantic escape, spa day pass, family stay and business stay.",
    ),
  },
  gallery: {
    title: l("Galerija", "Gallery"),
    kicker: l("Pogled iznutra", "A look inside"),
    intro: l(
      "Zavirite u sobe, wellness centar, restoran i proslave u Bali Colosseumu.",
      "Take a look at the rooms, wellness centre, restaurant and celebrations at Bali Colosseum.",
    ),
    metaDescription: l(
      "Fotografije hotela Bali Colosseum u Zemunu: sobe, apartmani, bazen, sauna, restoran i događaji.",
      "Photos of Bali Colosseum Hotel in Zemun: rooms, suites, pool, sauna, restaurant and events.",
    ),
  },
  contact: {
    title: l("Kontakt", "Contact"),
    kicker: l("Tu smo za vas", "We're here for you"),
    intro: l(
      "Recepcija radi 24 sata dnevno. Pozovite nas, pišite nam ili pošaljite upit preko forme — odgovaramo u najkraćem roku.",
      "Our reception is open 24 hours a day. Call us, write to us or send an enquiry through the form — we'll reply as soon as possible.",
    ),
    formTitle: l("Pošaljite upit", "Send an enquiry"),
    name: l("Ime i prezime", "Full name"),
    phone: l("Telefon", "Phone"),
    email: l("E-mail", "E-mail"),
    topic: l("Tema", "Topic"),
    topics: {
      stay: l("Smeštaj", "Accommodation"),
      spa: l("Wellness & Spa", "Wellness & Spa"),
      event: l("Događaj / proslava", "Event / celebration"),
      other: l("Ostalo", "Other"),
    },
    message: l("Poruka", "Message"),
    send: l("Pošalji upit", "Send enquiry"),
    formNote: l(
      "Klikom na dugme otvara se vaš e-mail program sa popunjenom porukom.",
      "Clicking the button opens your e-mail app with the message filled in.",
    ),
    gettingHere: l("Kako do nas", "Getting here"),
    gettingHereText: l(
      "Hotel se nalazi na Ugrinovačkom putu, u naselju Altina u Zemunu. Ispred hotela je besplatan privatni parking. Aerodromski transfer organizujemo uz doplatu — javite nam vreme dolaska.",
      "The hotel is on Ugrinovački put, in the Altina neighbourhood of Zemun. Free private parking is available in front of the hotel. Airport transfers can be arranged for a surcharge — just let us know your arrival time.",
    ),
    metaDescription: l(
      "Kontakt i lokacija hotela Bali Colosseum: Ugrinovački put 22. deo br. 31, Zemun (Altina), Beograd. Recepcija 24/7: +381 11 4088 510.",
      "Contact and location of Bali Colosseum Hotel: Ugrinovački put 22. deo No. 31, Zemun (Altina), Belgrade. 24/7 reception: +381 11 4088 510.",
    ),
  },
};
