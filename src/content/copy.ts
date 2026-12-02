import { l, type L10n } from "@/lib/i18n";
import type { RouteKey } from "@/lib/routes";

/*
 * Tone of voice: the host talking to a guest. Plain, warm, everyday words.
 * Short sentences, no marketing clichés. German uses "Sie", Russian uses "вы".
 */

export const nav: { key: RouteKey; label: L10n }[] = [
  { key: "rooms", label: l("Sobe i apartmani", "Rooms & Suites", "Zimmer & Suiten", "Номера") },
  { key: "wellness", label: l("Wellness & Spa", "Wellness & Spa", "Wellness & Spa", "Спа и бассейн") },
  { key: "dining", label: l("Restoran i bar", "Food & Drink", "Restaurant & Bar", "Ресторан и бар") },
  { key: "events", label: l("Proslave", "Events", "Feiern & Events", "Праздники") },
  { key: "offers", label: l("Ponude", "Offers", "Angebote", "Предложения") },
  { key: "gallery", label: l("Galerija", "Gallery", "Bilder", "Фото") },
  { key: "contact", label: l("Kontakt", "Contact", "Kontakt", "Контакты") },
];

export const ui = {
  book: l("Rezerviši", "Book", "Buchen", "Забронировать"),
  bookStay: l("Rezervišite smeštaj", "Book your stay", "Zimmer buchen", "Бронирование"),
  checkAvailability: l("Proveri slobodne sobe", "Check availability", "Freie Zimmer prüfen", "Проверить свободные номера"),
  checkIn: l("Dolazak", "Check-in", "Anreise", "Заезд"),
  checkOut: l("Odlazak", "Check-out", "Abreise", "Выезд"),
  adults: l("Odrasli", "Adults", "Erwachsene", "Взрослые"),
  children: l("Deca", "Children", "Kinder", "Дети"),
  guests: l("Broj gostiju", "Guests", "Personen", "Гости"),
  details: l("Pogledaj sobu", "See the room", "Zum Zimmer", "Подробнее"),
  discoverMore: l("Pogledajte", "Take a look", "Mehr dazu", "Подробнее"),
  enquire: l("Pošaljite upit", "Ask us", "Anfrage senden", "Написать нам"),
  viewAllRooms: l("Sve sobe", "All rooms", "Alle Zimmer", "Все номера"),
  viewGallery: l("Sve fotografije", "All photos", "Alle Bilder", "Все фото"),
  all: l("Sve", "All", "Alle", "Все"),
  rooms: l("Sobe", "Rooms", "Zimmer", "Номера"),
  suites: l("Apartmani", "Suites", "Suiten", "Люксы"),
  guestsCount: l("osobe", "guests", "Personen", "чел."),
  upTo: l("do", "up to", "bis", "до"),
  menu: l("Meni", "Menu", "Menü", "Меню"),
  close: l("Zatvori", "Close", "Schließen", "Закрыть"),
  previous: l("Prethodno", "Previous", "Zurück", "Назад"),
  next: l("Sledeće", "Next", "Weiter", "Далее"),
  includes: l("Šta dobijate", "What's included", "Das ist dabei", "Что входит"),
  roomFeatures: l("U sobi imate", "In the room", "Im Zimmer", "В номере"),
  otherRooms: l("Pogledajte i druge sobe", "Other rooms", "Weitere Zimmer", "Другие номера"),
  getDirections: l("Kako da stignete", "Get directions", "Route planen", "Проложить маршрут"),
  callUs: l("Pozovite nas", "Call us", "Rufen Sie an", "Позвоните нам"),
  writeUs: l("Pišite nam", "Email us", "Schreiben Sie uns", "Напишите нам"),
  address: l("Adresa", "Address", "Adresse", "Адрес"),
  phone: l("Telefon", "Phone", "Telefon", "Телефон"),
  email: l("E-mail", "Email", "E-Mail", "Почта"),
  reception: l("Recepcija radi non-stop", "Reception open 24/7", "Rezeption rund um die Uhr", "Ресепшен круглосуточно"),
  skipToContent: l("Preskoči na sadržaj", "Skip to content", "Zum Inhalt", "К содержанию"),
  bookingNote: l(
    "Rezervacija se otvara u novom prozoru.",
    "Booking opens in a new window.",
    "Die Buchung öffnet sich in einem neuen Fenster.",
    "Бронирование откроется в новом окне.",
  ),
  approx: l("oko", "about", "ca.", "около"),
  mapTitle: l("Mapa", "Map", "Karte", "Карта"),
  checkInFrom: l("Prijava od", "Check-in from", "Check-in ab", "Заезд с"),
  checkOutBy: l("Odjava do", "Check-out by", "Check-out bis", "Выезд до"),
  hotel: l("Hotel", "Hotel", "Hotel", "Отель"),
  pickerTitle: l("Izaberite jezik i valutu", "Select language and currency", "Sprache und Währung", "Язык и валюта"),
  language: l("Jezik", "Language", "Sprache", "Язык"),
  currency: l("Valuta", "Currency", "Währung", "Валюта"),
  confirm: l("Potvrdi", "Confirm", "Übernehmen", "Готово"),
};

export const footer = {
  tagline: l(
    "Hotel sa bazenom i spa centrom u Zemunu. Mirno, toplo i na petnaest minuta od aerodroma.",
    "A hotel with a pool and spa in Zemun. Quiet, friendly and fifteen minutes from the airport.",
    "Ein Hotel mit Pool und Spa in Zemun. Ruhig, herzlich und 15 Minuten vom Flughafen.",
    "Отель с бассейном и спа в Земуне. Тихо, уютно и в 15 минутах от аэропорта.",
  ),
  explore: l("Na sajtu", "On this site", "Übersicht", "Разделы"),
  contact: l("Kontakt", "Contact", "Kontakt", "Контакты"),
  info: l("Dobro je znati", "Good to know", "Gut zu wissen", "Полезно знать"),
  checkInOut: l(
    "Prijava od 13h, odjava do 11h",
    "Check-in from 1 pm, check-out by 11 am",
    "Check-in ab 13 Uhr, Check-out bis 11 Uhr",
    "Заезд с 13:00, выезд до 11:00",
  ),
  wifi: l("Wi-Fi je besplatan", "Free Wi-Fi", "WLAN kostenlos", "Wi-Fi бесплатный"),
  pets: l("Ljubimci, nažalost, ne mogu", "Sorry, no pets", "Haustiere leider nicht erlaubt", "С животными, к сожалению, нельзя"),
  rights: l("Sva prava zadržana.", "All rights reserved.", "Alle Rechte vorbehalten.", "Все права защищены."),
};

export const meta = {
  siteTitle: l(
    "Hotel sa bazenom i spa centrom u Zemunu",
    "Hotel with pool & spa in Belgrade",
    "Hotel mit Pool & Spa in Belgrad",
    "Отель с бассейном и спа в Белграде",
  ),
  siteDescription: l(
    "Bali Colosseum je hotel sa 4 zvezdice na Altini u Zemunu. Grejani bazen, sauna, đakuzi, 37 soba i apartmana, restoran i teretana sa bokserskim ringom.",
    "Bali Colosseum is a 4-star hotel in Altina, Zemun (Belgrade). Heated indoor pool, sauna, jacuzzi, 37 rooms and suites, a restaurant and a gym with a boxing ring.",
    "Das Bali Colosseum ist ein 4-Sterne-Hotel in Altina, Zemun (Belgrad). Beheiztes Hallenbad, Sauna, Whirlpool, 37 Zimmer und Suiten, Restaurant und Fitnessraum mit Boxring.",
    "Bali Colosseum — отель 4* в районе Алтина, Земун (Белград). Бассейн с подогревом, сауна, джакузи, 37 номеров, ресторан и тренажёрный зал с боксёрским рингом.",
  ),
  homeDescription: l(
    "Hotel sa 4 zvezdice u Zemunu: grejani bazen, sauna, đakuzi, 37 soba i apartmana, restoran, sala za proslave i teretana sa ringom. Petnaest minuta do aerodroma.",
    "4-star hotel in Zemun, Belgrade: heated indoor pool, sauna, jacuzzi, 37 rooms and suites, restaurant, banquet hall and a gym with a boxing ring. Fifteen minutes from the airport.",
    "4-Sterne-Hotel in Zemun, Belgrad: beheiztes Hallenbad, Sauna, Whirlpool, 37 Zimmer und Suiten, Restaurant, Festsaal und Fitnessraum mit Boxring. 15 Minuten zum Flughafen.",
    "Отель 4* в Земуне, Белград: бассейн с подогревом, сауна, джакузи, 37 номеров, ресторан, банкетный зал и тренажёрный зал с рингом. 15 минут до аэропорта.",
  ),
};

export const home = {
  heroTitle: l("Pravi odmor, ovde u Zemunu", "A proper break, right here in Zemun", "Richtig abschalten in Zemun", "Настоящий отдых в Земуне"),
  heroKicker: l(
    "Hotel sa bazenom i spa centrom · Beograd",
    "Hotel with pool & spa · Belgrade",
    "Hotel mit Pool & Spa · Belgrad",
    "Отель с бассейном и спа · Белград",
  ),
  introTitle: l("Dobro došli u Bali Colosseum", "Welcome to Bali Colosseum", "Willkommen im Bali Colosseum", "Добро пожаловать в Bali Colosseum"),
  introText: l(
    "Na Altini, u mirnom delu Zemuna, čeka vas hotel u kom se zaista odmara. Bazen je grejan, pa se pliva i usred zime. Tu su sauna i đakuzi, teretana sa pravim bokserskim ringom, a sobe su prostrane. Bilo da dolazite na vikend, poslom ili na proslavu, potrudićemo se da se osećate kao kod kuće. Do aerodroma je petnaestak minuta vožnje, a do centra Beograda dvadesetak.",
    "In Altina, a quiet part of Zemun, you'll find a hotel where you can properly rest. The pool is heated, so you can swim even in the middle of winter. There's a sauna and a jacuzzi, a gym with a real boxing ring, and the rooms are roomy. Whether you're here for a weekend, for work or for a celebration, we'll do our best to make you feel at home. The airport is about fifteen minutes away by car, central Belgrade about twenty.",
    "In Altina, einem ruhigen Viertel von Zemun, finden Sie ein Hotel, in dem man wirklich zur Ruhe kommt. Der Pool ist beheizt, geschwommen wird also auch mitten im Winter. Dazu gibt es Sauna und Whirlpool, einen Fitnessraum mit echtem Boxring und geräumige Zimmer. Ob Wochenende, Geschäftsreise oder Familienfeier: Bei uns sollen Sie sich wie zu Hause fühlen. Zum Flughafen sind es rund 15 Minuten mit dem Auto, ins Belgrader Zentrum etwa 20.",
    "В Алтине, тихом районе Земуна, есть отель, где можно по-настоящему отдохнуть. Бассейн с подогревом, так что плавать можно даже зимой. Есть сауна и джакузи, тренажёрный зал с настоящим боксёрским рингом, а номера просторные. Приезжаете ли вы на выходные, по работе или на праздник, мы постараемся, чтобы вы чувствовали себя как дома. До аэропорта минут пятнадцать на машине, до центра Белграда около двадцати.",
  ),
  stats: [
    { value: "37", label: l("soba i apartmana", "rooms & suites", "Zimmer & Suiten", "номеров") },
    { value: "4★", label: l("hotel", "hotel", "Hotel", "отель") },
    { value: "24/7", label: l("recepcija", "reception", "Rezeption", "ресепшен") },
    { value: "15'", label: l("do aerodroma", "to the airport", "zum Flughafen", "до аэропорта") },
  ],
  offersTitle: l("Paketi za svačiji odmor", "Packages for every kind of break", "Pakete für jede Auszeit", "Пакеты на любой вкус"),
  offersText: l(
    "Za vikend udvoje, za celu porodicu ili samo za jedan dan na bazenu.",
    "For a weekend for two, for the whole family, or just one day at the pool.",
    "Für ein Wochenende zu zweit, für die ganze Familie oder nur einen Tag am Pool.",
    "На выходные вдвоём, всей семьёй или просто на день у бассейна.",
  ),
  roomsTitle: l("Sobe i apartmani", "Rooms & Suites", "Zimmer & Suiten", "Номера и люксы"),
  roomsText: l(
    "Od sobe za dvoje do apartmana sa sopstvenim bazenom. Ukupno 37, pa se nađe za svakoga.",
    "From a room for two to a suite with its own pool. 37 in total, so there's one for everyone.",
    "Vom Doppelzimmer bis zur Suite mit eigenem Pool. Insgesamt 37, da ist für jeden etwas dabei.",
    "От номера для двоих до люкса с собственным бассейном. Всего 37, так что подберём для каждого.",
  ),
  wellnessTitle: l("Bazen, sauna i masaža", "Pool, sauna and massage", "Pool, Sauna und Massage", "Бассейн, сауна и массаж"),
  wellnessText: l(
    "Ovo je deo hotela zbog kog nam se gosti vraćaju. Bazen je grejan i radi cele godine, posle plivanja vas čekaju sauna i đakuzi, a ako vas bole leđa, tu je i masaža. Ponesite samo kupaći, peškire i bademantil vam dajemo mi.",
    "This is the part of the hotel our guests keep coming back for. The pool is heated and open all year, the sauna and jacuzzi are waiting after your swim, and if your back is aching there's massage too. Just bring your swimsuit. Towels and a bathrobe are on us.",
    "Wegen dieses Bereichs kommen unsere Gäste immer wieder. Der Pool ist beheizt und das ganze Jahr geöffnet, nach dem Schwimmen warten Sauna und Whirlpool, und wenn der Rücken zwickt, gibt es auch Massagen. Bringen Sie nur Ihre Badesachen mit. Handtücher und Bademantel bekommen Sie von uns.",
    "Именно ради этого гости возвращаются к нам снова. Бассейн с подогревом работает круглый год, после плавания ждут сауна и джакузи, а если устала спина, есть и массаж. Возьмите только купальник, полотенце и халат мы дадим.",
  ),
  diningTitle: l("Dobro jelo, bez žurbe", "Good food, no rush", "Gutes Essen, ganz ohne Eile", "Вкусно и без спешки"),
  diningText: l(
    "Doručak je bogat i ima za svakoga, a uveče možete da sednete na večeru uz čašu dobrog vina. Uz bazen je bar, a kafu možete da popijete i u lobiju.",
    "Breakfast is generous with something for everyone, and in the evening you can sit down to dinner with a glass of good wine. There's a bar by the pool, and you can have a coffee in the lobby too.",
    "Das Frühstück ist reichlich und für jeden ist etwas dabei. Abends gibt es ein gutes Essen und ein Glas Wein. Am Pool gibt es eine Bar, und einen Kaffee bekommen Sie auch in der Lobby.",
    "Завтрак сытный, каждый найдёт что-то по вкусу, а вечером можно спокойно поужинать с бокалом хорошего вина. У бассейна есть бар, а кофе можно выпить и в лобби.",
  ),
  eventsTitle: l("Proslave i događaji", "Celebrations & events", "Feiern & Events", "Праздники и мероприятия"),
  eventsText: l(
    "Imamo salu za proslave i salu za sastanke, a gosti mogu i da prenoće i da odu na bazen. Venčanja, krštenja, rođendani, poslovni sastanci, sve smo to već radili.",
    "We have a banquet hall and a meeting room, and your guests can stay the night and use the pool too. Weddings, christenings, birthdays, business meetings: we've done them all.",
    "Wir haben einen Festsaal und einen Besprechungsraum, und Ihre Gäste können bei uns übernachten und in den Pool. Hochzeiten, Taufen, Geburtstage, Meetings: Das alles haben wir schon oft gemacht.",
    "У нас есть банкетный зал и переговорная, а гости могут остаться на ночь и сходить в бассейн. Свадьбы, крестины, дни рождения, деловые встречи — всё это мы уже не раз проводили.",
  ),
  locationTitle: l("Gde se nalazimo", "Where to find us", "So finden Sie uns", "Где мы находимся"),
  locationText: l(
    "Na Altini smo, na Ugrinovačkom putu. Dovoljno daleko od gužve da se lepo naspavate, a dovoljno blizu da za par minuta budete na zemunskom keju, na Gardošu ili u gradu.",
    "We're in Altina, on Ugrinovački put. Far enough from the traffic to get a good night's sleep, close enough to be on the Zemun quay, at Gardoš Tower or in town within minutes.",
    "Sie finden uns in Altina an der Ugrinovački put. Weit genug weg vom Trubel, um gut zu schlafen, und nah genug, um in ein paar Minuten am Kai von Zemun, am Gardoš-Turm oder in der Stadt zu sein.",
    "Мы в Алтине, на улице Угриновачки пут. Достаточно далеко от шума, чтобы хорошо выспаться, и достаточно близко, чтобы за несколько минут доехать до набережной Земуна, башни Гардош или центра.",
  ),
  distancesTitle: l("Koliko je daleko", "How far is it", "Wie weit ist es", "Сколько ехать"),
  galleryTitle: l("Fotografije", "Photos", "Bilder", "Фотографии"),
  ctaTitle: l("Pozovite, dogovorićemo se", "Give us a call", "Rufen Sie einfach an", "Звоните, договоримся"),
  ctaText: l(
    "Recepcija radi non-stop. Recite nam kada dolazite i koliko vas je, a mi ćemo vam predložiti sobu.",
    "Our reception is open around the clock. Tell us when you're coming and how many of you there are, and we'll suggest a room.",
    "Unsere Rezeption ist rund um die Uhr da. Sagen Sie uns, wann Sie kommen und mit wie vielen Personen, und wir schlagen Ihnen ein Zimmer vor.",
    "Ресепшен работает круглосуточно. Скажите, когда приезжаете и сколько вас, и мы подберём номер.",
  ),
};

export const pages = {
  rooms: {
    title: l("Sobe i apartmani", "Rooms & Suites", "Zimmer & Suiten", "Номера и люксы"),
    kicker: l("Smeštaj", "Stay", "Übernachten", "Проживание"),
    intro: l(
      "Imamo 37 soba i apartmana. U svakoj je klima, kupatilo, bademantil i besplatan Wi-Fi. Neke imaju i sopstvenu saunu, a jedan apartman ima i svoj bazen.",
      "We have 37 rooms and suites. Each one has air conditioning, a private bathroom, bathrobes and free Wi-Fi. Some have their own sauna, and one suite even has its own pool.",
      "Wir haben 37 Zimmer und Suiten. Alle haben Klimaanlage, eigenes Bad, Bademäntel und kostenloses WLAN. Manche haben eine eigene Sauna, und eine Suite sogar einen eigenen Pool.",
      "У нас 37 номеров и люксов. В каждом есть кондиционер, своя ванная, халаты и бесплатный Wi-Fi. В некоторых есть своя сауна, а в одном люксе даже собственный бассейн.",
    ),
    metaDescription: l(
      "Sobe i apartmani u hotelu Bali Colosseum u Zemunu: dvokrevetne i porodične sobe, sobe sa saunom i apartman sa privatnim bazenom.",
      "Rooms and suites at Bali Colosseum Hotel in Zemun: double and family rooms, rooms with a sauna and a suite with a private pool.",
      "Zimmer und Suiten im Bali Colosseum in Zemun: Doppel- und Familienzimmer, Zimmer mit Sauna und eine Suite mit eigenem Pool.",
      "Номера отеля Bali Colosseum в Земуне: двухместные и семейные номера, номера с сауной и люкс с собственным бассейном.",
    ),
  },
  wellness: {
    title: l("Wellness & Spa", "Wellness & Spa", "Wellness & Spa", "Спа и бассейн"),
    kicker: l("Bazen, sauna, masaža", "Pool, sauna, massage", "Pool, Sauna, Massage", "Бассейн, сауна, массаж"),
    intro: l(
      "Napolju može da pada sneg, kod nas je voda topla. Bazen radi cele godine, sauna i đakuzi su odmah pored, a za masažu se samo javite na recepciju. Bademantil, peškir i papuče dobijate od nas.",
      "It can be snowing outside, the water here is still warm. The pool is open all year, the sauna and jacuzzi are right next to it, and for a massage just ask at reception. Bathrobe, towel and slippers are on us.",
      "Draußen darf es ruhig schneien, bei uns ist das Wasser warm. Der Pool hat das ganze Jahr geöffnet, Sauna und Whirlpool sind gleich nebenan, und für eine Massage sagen Sie einfach an der Rezeption Bescheid. Bademantel, Handtuch und Hausschuhe bekommen Sie von uns.",
      "На улице может идти снег, а у нас вода тёплая. Бассейн работает круглый год, сауна и джакузи рядом, а на массаж можно записаться на ресепшене. Халат, полотенце и тапочки даём мы.",
    ),
    featuresTitle: l("Šta vas čeka", "What's waiting for you", "Was Sie erwartet", "Что вас ждёт"),
    features: [
      {
        title: l("Grejani bazen", "Heated pool", "Beheizter Pool", "Бассейн с подогревом"),
        text: l(
          "Zatvoren je, pa se pliva i leti i zimi. Pored su ležaljke i bar.",
          "It's indoors, so you can swim summer and winter. Loungers and a bar are right there.",
          "Er ist drinnen, also schwimmen Sie im Sommer wie im Winter. Liegen und Bar gleich daneben.",
          "Он крытый, так что плавать можно и летом, и зимой. Рядом шезлонги и бар.",
        ),
      },
      {
        title: l("Sauna", "Sauna", "Sauna", "Сауна"),
        text: l(
          "Dobro se oznojite, opustite mišiće i izađete kao nov čovek.",
          "Have a good sweat, loosen up your muscles and come out a new person.",
          "Einmal richtig schwitzen, die Muskeln lockern und wie neu herauskommen.",
          "Хорошенько пропаритесь, расслабьте мышцы и выйдите как новенький.",
        ),
      },
      {
        title: l("Đakuzi", "Jacuzzi", "Whirlpool", "Джакузи"),
        text: l(
          "Topla voda i mehurići. Najbolji kraj dana, posebno zimi.",
          "Warm water and bubbles. The best way to end the day, especially in winter.",
          "Warmes Wasser und Blubberblasen. Der schönste Tagesausklang, gerade im Winter.",
          "Тёплая вода и пузырьки. Лучшее завершение дня, особенно зимой.",
        ),
      },
      {
        title: l("Masaže i nega", "Massage & beauty", "Massage & Pflege", "Массаж и уход"),
        text: l(
          "Masaža za opuštanje, tretmani lica i ulepšavanje. Samo zakažite termin.",
          "Relaxing massage, facials and beauty treatments. Just book a time.",
          "Entspannungsmassage, Gesichtsbehandlungen und Beauty. Einfach einen Termin ausmachen.",
          "Расслабляющий массаж, уход за лицом и бьюти-процедуры. Просто запишитесь.",
        ),
      },
      {
        title: l("Teretana i ring", "Gym & boxing ring", "Fitness & Boxring", "Зал и ринг"),
        text: l(
          "Pravi bokserski ring, džakovi, trake i tegovi. Za one koji ni na odmoru ne preskaču trening.",
          "A real boxing ring, punch bags, treadmills and weights. For those who don't skip a workout, even on holiday.",
          "Ein echter Boxring, Sandsäcke, Laufbänder und Gewichte. Für alle, die auch im Urlaub nicht aufs Training verzichten.",
          "Настоящий боксёрский ринг, груши, дорожки и гантели. Для тех, кто и в отпуске не пропускает тренировки.",
        ),
      },
      {
        title: l("Spa samo za vas", "Your own private spa", "Spa nur für Sie", "Спа только для вас"),
        text: l(
          "Neki apartmani imaju privatan termin u spa centru, a neke sobe i sopstvenu saunu.",
          "Some suites come with a private spa session, and some rooms have their own sauna.",
          "Einige Suiten haben eine private Spa-Zeit, manche Zimmer sogar eine eigene Sauna.",
          "В некоторых люксах есть приватное время в спа, а в некоторых номерах своя сауна.",
        ),
      },
    ],
    gymKicker: l("Teretana", "Gym", "Fitness", "Тренажёрный зал"),
    gymTitle: l("Pravi bokserski ring, u hotelu", "A real boxing ring, inside the hotel", "Ein echter Boxring, mitten im Hotel", "Настоящий боксёрский ринг прямо в отеле"),
    gymText: l(
      "Ovo retko koji hotel ima. Dole je pravi ring sa svim što ide uz njega: džakovi, kruške, trake za trčanje i tegovi, a sa galerije iznad može da se gleda trening. Dođite da se oznojite, pa pravo u bazen i saunu.",
      "Not many hotels have one of these. Downstairs there's a real ring with everything that goes with it: punch bags, speed bags, treadmills and weights, and you can watch the training from the gallery above. Work up a sweat, then head straight to the pool and sauna.",
      "Das hat kaum ein Hotel. Unten steht ein echter Boxring mit allem, was dazugehört: Sandsäcke, Boxbirnen, Laufbänder und Gewichte, und von der Galerie oben kann man beim Training zuschauen. Erst schwitzen, dann ab in den Pool und die Sauna.",
      "Такое есть далеко не в каждом отеле. Внизу настоящий ринг со всем, что нужно: груши, пневмогруши, беговые дорожки и гантели, а с галереи сверху можно смотреть тренировку. Сначала попотеть, потом сразу в бассейн и сауну.",
    ),
    dayPassKicker: l("Dnevni spa", "Day pass", "Tageskarte", "Дневной спа"),
    dayPassTitle: l(
      "Ne morate da spavate kod nas da biste došli na bazen",
      "You don't have to stay with us to use the pool",
      "Sie müssen nicht bei uns übernachten, um in den Pool zu gehen",
      "Чтобы прийти в бассейн, не обязательно у нас жить",
    ),
    dayPassText: l(
      "Dođite na jedan dan: bazen, sauna i đakuzi, a ako želite i masaža. Javite nam se dan ranije da vam rezervišemo termin.",
      "Come for the day: pool, sauna and jacuzzi, plus a massage if you like. Give us a call the day before so we can book you in.",
      "Kommen Sie für einen Tag: Pool, Sauna und Whirlpool, wenn Sie möchten auch mit Massage. Melden Sie sich am besten einen Tag vorher.",
      "Приходите на день: бассейн, сауна и джакузи, а по желанию и массаж. Позвоните за день, чтобы мы вас записали.",
    ),
    metaDescription: l(
      "Spa centar hotela Bali Colosseum u Zemunu: grejani bazen, sauna, đakuzi, masaže, teretana i dnevne karte za bazen.",
      "Spa at Bali Colosseum Hotel in Zemun: heated indoor pool, sauna, jacuzzi, massage, gym and day passes.",
      "Spa im Bali Colosseum in Zemun: beheiztes Hallenbad, Sauna, Whirlpool, Massagen, Fitnessraum und Tageskarten.",
      "Спа отеля Bali Colosseum в Земуне: бассейн с подогревом, сауна, джакузи, массаж, тренажёрный зал и дневные посещения.",
    ),
  },
  dining: {
    title: l("Restoran i bar", "Food & Drink", "Restaurant & Bar", "Ресторан и бар"),
    kicker: l("Dobro jelo, bez žurbe", "Good food, no rush", "Gutes Essen, ganz ohne Eile", "Вкусно и без спешки"),
    intro: l(
      "Kod nas se jede kao kod kuće, samo bez pranja sudova. Ujutru doručak, preko dana nešto lagano, a uveče prava večera uz vino. Ako vam se ne izlazi iz sobe, donećemo vam.",
      "We cook like at home, minus the washing-up. Breakfast in the morning, something light during the day and a proper dinner with wine in the evening. If you'd rather stay in your room, we'll bring it to you.",
      "Bei uns isst man wie zu Hause, nur ohne Abwasch. Morgens Frühstück, tagsüber etwas Leichtes und abends ein richtiges Abendessen mit Wein. Wenn Sie lieber im Zimmer bleiben, bringen wir es Ihnen.",
      "У нас кормят как дома, только посуду мыть не надо. Утром завтрак, днём что-нибудь лёгкое, вечером настоящий ужин с вином. А если не хочется выходить из номера, принесём.",
    ),
    venues: [
      {
        title: l("Restoran", "Restaurant", "Restaurant", "Ресторан"),
        text: l(
          "Domaća i savremena kuhinja od sezonskih namirnica. Za doručak ima i vegetarijanskog, veganskog, bez glutena, a i halal na zahtev.",
          "Local and modern dishes from seasonal produce. Breakfast includes vegetarian, vegan and gluten-free options, and halal on request.",
          "Heimische und moderne Küche aus saisonalen Zutaten. Zum Frühstück gibt es auch Vegetarisches, Veganes, Glutenfreies und auf Wunsch Halal.",
          "Домашняя и современная кухня из сезонных продуктов. На завтрак есть вегетарианское, веганское, без глютена, а по запросу и халяль.",
        ),
      },
      {
        title: l("Bar kod bazena", "Pool bar", "Poolbar", "Бар у бассейна"),
        text: l(
          "Kafa, ceđeni sok, koktel ili nešto malo za prezalogajiti, a sve to u bademantilu.",
          "Coffee, fresh juice, a cocktail or a little snack, all without getting out of your bathrobe.",
          "Kaffee, frischer Saft, ein Cocktail oder ein kleiner Snack, und das alles im Bademantel.",
          "Кофе, свежевыжатый сок, коктейль или перекусить, и всё это прямо в халате.",
        ),
      },
      {
        title: l("Lobi", "Lobby", "Lobby", "Лобби"),
        text: l(
          "Jutarnja kafa ili piće pred spavanje, u lobiju koji ćete teško zaboraviti.",
          "Morning coffee or a nightcap, in a lobby you won't forget in a hurry.",
          "Der Kaffee am Morgen oder ein Absacker am Abend, in einer Lobby, die man so schnell nicht vergisst.",
          "Утренний кофе или бокал перед сном в лобби, которое трудно забыть.",
        ),
      },
      {
        title: l("Hrana u sobu", "Room service", "Zimmerservice", "Еда в номер"),
        text: l(
          "Doručak u krevetu ili večera u miru sobe. Samo pozovite recepciju.",
          "Breakfast in bed or a quiet dinner in your room. Just call reception.",
          "Frühstück im Bett oder ein ruhiges Abendessen im Zimmer. Rufen Sie einfach an der Rezeption an.",
          "Завтрак в постель или тихий ужин в номере. Просто позвоните на ресепшен.",
        ),
      },
    ],
    metaDescription: l(
      "Restoran, bar kod bazena i lobi hotela Bali Colosseum u Zemunu. Doručak, ručak, večera i hrana u sobu.",
      "Restaurant, pool bar and lobby at Bali Colosseum Hotel in Zemun. Breakfast, lunch, dinner and room service.",
      "Restaurant, Poolbar und Lobby im Bali Colosseum in Zemun. Frühstück, Mittag- und Abendessen und Zimmerservice.",
      "Ресторан, бар у бассейна и лобби отеля Bali Colosseum в Земуне. Завтрак, обед, ужин и еда в номер.",
    ),
  },
  events: {
    title: l("Proslave i događaji", "Celebrations & events", "Feiern & Events", "Праздники и мероприятия"),
    kicker: l("Slavite kod nas", "Celebrate with us", "Feiern Sie bei uns", "Празднуйте у нас"),
    intro: l(
      "Za veliko slavlje ili mali sastanak, mi brinemo o hrani, sali i sitnicama. Vi samo dovedite goste. Ako ostaju da prespavaju, tu su sobe, a sutradan i bazen.",
      "Big party or small meeting, we take care of the food, the room and the little things. You just bring the guests. If they want to stay over, we have rooms, and the pool for the morning after.",
      "Ob große Feier oder kleines Meeting: Wir kümmern uns um Essen, Saal und Kleinigkeiten. Sie bringen nur die Gäste mit. Wer über Nacht bleibt, bekommt ein Zimmer, und am nächsten Morgen wartet der Pool.",
      "Большой праздник или небольшая встреча — мы позаботимся о еде, зале и мелочах. От вас только гости. Кто захочет остаться, тому найдётся номер, а утром и бассейн.",
    ),
    types: [
      {
        title: l("Venčanja", "Weddings", "Hochzeiten", "Свадьбы"),
        text: l(
          "Sala za slavlje, apartman za mladence, a pre ceremonije i malo spa da smirite nerve.",
          "A hall for the party, a suite for the newlyweds, and a little spa time before the ceremony to calm the nerves.",
          "Ein Saal zum Feiern, eine Suite für das Brautpaar und vor der Trauung ein bisschen Spa gegen die Aufregung.",
          "Зал для праздника, люкс для молодожёнов, а перед церемонией немного спа, чтобы успокоить нервы.",
        ),
      },
      {
        title: l("Krštenja i rođendani", "Christenings & birthdays", "Taufen & Geburtstage", "Крестины и дни рождения"),
        text: l(
          "Porodična slavlja uz meni koji zajedno sastavimo, po vašem ukusu.",
          "Family celebrations with a menu we put together with you, just the way you like it.",
          "Familienfeiern mit einem Menü, das wir gemeinsam mit Ihnen zusammenstellen.",
          "Семейные праздники с меню, которое мы составим вместе с вами, по вашему вкусу.",
        ),
      },
      {
        title: l("Poslovni sastanci", "Business meetings", "Geschäftstreffen", "Деловые встречи"),
        text: l(
          "Sala za sastanke, Wi-Fi i kafa. Blizu aerodroma i Sajma.",
          "A meeting room, Wi-Fi and coffee. Close to the airport and the Fair.",
          "Besprechungsraum, WLAN und Kaffee. Nah am Flughafen und an der Messe.",
          "Переговорная, Wi-Fi и кофе. Рядом аэропорт и ярмарка.",
        ),
      },
      {
        title: l("Team building", "Team building", "Teambuilding", "Тимбилдинг"),
        text: l(
          "Prepodne radite, popodne bazen i sauna, a uveče zajednička večera.",
          "Work in the morning, pool and sauna in the afternoon, dinner together in the evening.",
          "Vormittags arbeiten, nachmittags Pool und Sauna, abends gemeinsam essen.",
          "Утром работа, днём бассейн и сауна, вечером общий ужин.",
        ),
      },
    ],
    planKicker: l("Dogovor", "Planning", "Planung", "Как договориться"),
    planTitle: l("Recite nam šta slavite", "Tell us what you're celebrating", "Sagen Sie uns, was Sie feiern", "Расскажите, что празднуете"),
    planText: l(
      "Javite nam datum, koliko vas je i šta slavite. Mi ćemo vam poslati predlog menija, raspored stolova i cenu, a ako treba i ponudu za sobe.",
      "Let us know the date, how many guests and what you're celebrating. We'll send you a menu idea, a table plan and a price, plus rooms if you need them.",
      "Nennen Sie uns Datum, Gästezahl und Anlass. Wir schicken Ihnen einen Menüvorschlag, einen Tischplan und den Preis, auf Wunsch auch ein Angebot für Zimmer.",
      "Сообщите дату, сколько будет гостей и какой повод. Мы пришлём вариант меню, рассадку и цену, а если нужно, и предложение по номерам.",
    ),
    metaDescription: l(
      "Sala za proslave i sala za sastanke u hotelu Bali Colosseum u Zemunu: venčanja, krštenja, rođendani, sastanci i team building.",
      "Banquet hall and meeting room at Bali Colosseum Hotel, Zemun: weddings, christenings, birthdays, meetings and team building.",
      "Festsaal und Besprechungsraum im Bali Colosseum in Zemun: Hochzeiten, Taufen, Geburtstage, Meetings und Teambuilding.",
      "Банкетный зал и переговорная в отеле Bali Colosseum в Земуне: свадьбы, крестины, дни рождения, встречи и тимбилдинг.",
    ),
  },
  offers: {
    title: l("Ponude", "Offers", "Angebote", "Предложения"),
    kicker: l("Paketi", "Packages", "Pakete", "Пакеты"),
    intro: l(
      "Spremili smo nekoliko paketa, a sve se može i prilagoditi. Pošaljite nam upit sa datumima i javićemo vam cenu.",
      "We've put together a few packages, and everything can be adjusted. Send us your dates and we'll get back to you with a price.",
      "Wir haben ein paar Pakete geschnürt, und alles lässt sich anpassen. Schicken Sie uns Ihre Reisedaten, und wir melden uns mit einem Preis.",
      "Мы подготовили несколько пакетов, и всё можно подстроить под вас. Пришлите даты, и мы сообщим цену.",
    ),
    metaDescription: l(
      "Ponude hotela Bali Colosseum: wellness vikend, romantični vikend, dnevni spa, porodični odmor i poslovni boravak.",
      "Offers at Bali Colosseum Hotel: wellness weekend, romantic weekend, spa day pass, family stay and business stay.",
      "Angebote im Bali Colosseum: Wellness-Wochenende, romantisches Wochenende, Spa-Tageskarte, Familienurlaub und Geschäftsreise.",
      "Предложения отеля Bali Colosseum: велнес-выходные, романтические выходные, дневной спа, семейный отдых и деловая поездка.",
    ),
  },
  gallery: {
    title: l("Galerija", "Gallery", "Bilder", "Фото"),
    kicker: l("Pogledajte kako izgleda", "See for yourself", "Schauen Sie sich um", "Посмотрите сами"),
    intro: l(
      "Sobe, bazen, restoran i proslave. Bolje da vidite nego da vam pričamo.",
      "Rooms, pool, restaurant and celebrations. Better to see it than to read about it.",
      "Zimmer, Pool, Restaurant und Feiern. Sehen ist besser als lesen.",
      "Номера, бассейн, ресторан и праздники. Лучше один раз увидеть.",
    ),
    metaDescription: l(
      "Fotografije hotela Bali Colosseum u Zemunu: sobe, apartmani, bazen, sauna, restoran i proslave.",
      "Photos of Bali Colosseum Hotel in Zemun: rooms, suites, pool, sauna, restaurant and events.",
      "Bilder vom Bali Colosseum in Zemun: Zimmer, Suiten, Pool, Sauna, Restaurant und Feiern.",
      "Фотографии отеля Bali Colosseum в Земуне: номера, люксы, бассейн, сауна, ресторан и праздники.",
    ),
  },
  contact: {
    title: l("Kontakt", "Contact", "Kontakt", "Контакты"),
    kicker: l("Tu smo, javite se", "We're here, get in touch", "Wir sind für Sie da", "Мы на связи"),
    intro: l(
      "Recepcija radi non-stop, i danju i noću. Najbrže je da nas pozovete, a možete i da pišete ili pošaljete upit preko forme.",
      "Reception is open day and night. Calling is quickest, but you can also email us or use the form.",
      "Die Rezeption ist Tag und Nacht besetzt. Am schnellsten geht es per Telefon, Sie können uns aber auch schreiben oder das Formular nutzen.",
      "Ресепшен работает днём и ночью. Быстрее всего позвонить, но можно и написать или отправить запрос через форму.",
    ),
    formTitle: l("Pošaljite upit", "Send us a message", "Schreiben Sie uns", "Напишите нам"),
    name: l("Ime i prezime", "Your name", "Ihr Name", "Ваше имя"),
    phone: l("Telefon", "Phone", "Telefon", "Телефон"),
    email: l("E-mail", "Email", "E-Mail", "Почта"),
    topic: l("Pišete nam zbog", "What's it about", "Worum geht es", "По какому вопросу"),
    topics: {
      stay: l("Smeštaja", "A stay", "Übernachtung", "Проживание"),
      spa: l("Bazena i spa", "Pool & spa", "Pool & Spa", "Бассейн и спа"),
      event: l("Proslave", "An event", "Feier / Event", "Праздник"),
      other: l("Nečeg drugog", "Something else", "Etwas anderes", "Другое"),
    },
    message: l("Poruka", "Message", "Nachricht", "Сообщение"),
    send: l("Pošalji", "Send", "Absenden", "Отправить"),
    formNote: l(
      "Kad kliknete, otvoriće vam se e-mail sa već popunjenom porukom.",
      "When you click, your email app opens with the message already filled in.",
      "Beim Klick öffnet sich Ihr E-Mail-Programm mit der fertigen Nachricht.",
      "После нажатия откроется почта с уже заполненным письмом.",
    ),
    gettingHere: l("Kako do nas", "Getting here", "Anfahrt", "Как добраться"),
    gettingHereText: l(
      "Nalazimo se na Ugrinovačkom putu, na Altini u Zemunu. Do centra Beograda ima dvadesetak minuta kolima ili taksijem. Ako dolazite avionom, javite nam kada sletate pa ćemo poslati prevoz (uz doplatu).",
      "We're on Ugrinovački put in Altina, Zemun. Central Belgrade is about twenty minutes by car or taxi. Flying in? Tell us when you land and we'll send a car to pick you up (for a small fee).",
      "Sie finden uns an der Ugrinovački put in Altina, Zemun. Ins Belgrader Zentrum sind es rund 20 Minuten mit Auto oder Taxi. Sie kommen mit dem Flugzeug? Sagen Sie uns, wann Sie landen, dann holen wir Sie gegen Aufpreis ab.",
      "Мы на улице Угриновачки пут, в Алтине, Земун. До центра Белграда минут двадцать на машине или такси. Прилетаете? Сообщите время посадки, и мы пришлём машину (за дополнительную плату).",
    ),
    metaDescription: l(
      "Kontakt hotela Bali Colosseum: Ugrinovački put 22. deo br. 31, Zemun (Altina), Beograd. Recepcija non-stop: +381 11 4088 510.",
      "Contact Bali Colosseum Hotel: Ugrinovački put 22. deo No. 31, Zemun (Altina), Belgrade. Reception 24/7: +381 11 4088 510.",
      "Kontakt Bali Colosseum: Ugrinovački put 22. deo Nr. 31, Zemun (Altina), Belgrad. Rezeption rund um die Uhr: +381 11 4088 510.",
      "Контакты отеля Bali Colosseum: Ugrinovački put 22. deo, 31, Земун (Алтина), Белград. Ресепшен круглосуточно: +381 11 4088 510.",
    ),
  },
};
