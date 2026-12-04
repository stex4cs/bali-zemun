import { l, type L10n } from "@/lib/i18n";
import type { RouteKey } from "@/lib/routes";

/*
 * Tone of voice (requested by the hotel owner): refined and cultivated, in the
 * manner of established luxury hotels. Calm, descriptive sentences; courteous
 * address ("Vi/Vas/Vaš" capitalised in Serbian, "Sie" in German, "Вы" in Russian).
 * No slang, no exclamation marks, no empty superlatives.
 *
 * Navigation follows the guest's journey: arrival, restaurant, rooms, spa.
 */

export const nav: { key: RouteKey; label: L10n }[] = [
  { key: "dining", label: l("Restoran i bar", "Restaurant & Bar", "Restaurant & Bar", "Ресторан и бар") },
  { key: "rooms", label: l("Sobe i apartmani", "Rooms & Suites", "Zimmer & Suiten", "Номера и люксы") },
  { key: "wellness", label: l("Wellness & Spa", "Wellness & Spa", "Wellness & Spa", "Велнес и спа") },
  { key: "events", label: l("Događaji", "Events", "Veranstaltungen", "Мероприятия") },
  { key: "offers", label: l("Ponude", "Offers", "Angebote", "Предложения") },
  { key: "gallery", label: l("Galerija", "Gallery", "Galerie", "Галерея") },
  { key: "contact", label: l("Kontakt", "Contact", "Kontakt", "Контакты") },
];

export const ui = {
  book: l("Rezervišite", "Book", "Buchen", "Забронировать"),
  bookStay: l("Rezervacija", "Reservation", "Reservierung", "Бронирование"),
  checkAvailability: l("Proverite dostupnost", "Check availability", "Verfügbarkeit prüfen", "Проверить наличие"),
  checkIn: l("Dolazak", "Arrival", "Anreise", "Заезд"),
  checkOut: l("Odlazak", "Departure", "Abreise", "Выезд"),
  adults: l("Odrasli", "Adults", "Erwachsene", "Взрослые"),
  children: l("Deca", "Children", "Kinder", "Дети"),
  guests: l("Broj gostiju", "Number of guests", "Anzahl der Gäste", "Количество гостей"),
  details: l("Detaljnije", "View details", "Details", "Подробнее"),
  discoverMore: l("Saznajte više", "Discover more", "Mehr erfahren", "Узнать больше"),
  enquire: l("Pošaljite upit", "Send an enquiry", "Anfrage senden", "Отправить запрос"),
  viewAllRooms: l("Sve sobe i apartmani", "All rooms & suites", "Alle Zimmer & Suiten", "Все номера и люксы"),
  viewGallery: l("Pogledajte galeriju", "View the gallery", "Zur Galerie", "Смотреть галерею"),
  all: l("Sve", "All", "Alle", "Все"),
  rooms: l("Sobe", "Rooms", "Zimmer", "Номера"),
  suites: l("Apartmani", "Suites", "Suiten", "Люксы"),
  guestsCount: l("osobe", "guests", "Personen", "гостей"),
  upTo: l("do", "up to", "bis zu", "до"),
  menu: l("Meni", "Menu", "Menü", "Меню"),
  close: l("Zatvori", "Close", "Schließen", "Закрыть"),
  previous: l("Prethodno", "Previous", "Zurück", "Назад"),
  next: l("Sledeće", "Next", "Weiter", "Далее"),
  includes: l("Paket obuhvata", "The package includes", "Im Paket enthalten", "В пакет входит"),
  roomFeatures: l("Sadržaj sobe", "Room amenities", "Ausstattung", "Удобства в номере"),
  otherRooms: l("Ostale sobe i apartmani", "Other rooms & suites", "Weitere Zimmer & Suiten", "Другие номера и люксы"),
  getDirections: l("Uputstva za dolazak", "Get directions", "Route planen", "Как добраться"),
  callUs: l("Pozovite nas", "Call us", "Rufen Sie uns an", "Позвоните нам"),
  writeUs: l("Pišite nam", "Write to us", "Schreiben Sie uns", "Напишите нам"),
  address: l("Adresa", "Address", "Adresse", "Адрес"),
  phone: l("Telefon", "Telephone", "Telefon", "Телефон"),
  email: l("E-pošta", "E-mail", "E-Mail", "Эл. почта"),
  reception: l("Recepcija 24/7", "Reception 24/7", "Rezeption 24/7", "Ресепшен 24/7"),
  skipToContent: l("Preskoči na sadržaj", "Skip to content", "Zum Inhalt springen", "Перейти к содержанию"),
  bookingNote: l(
    "Rezervacija se otvara u novom prozoru.",
    "The reservation opens in a new window.",
    "Die Reservierung öffnet sich in einem neuen Fenster.",
    "Бронирование откроется в новом окне.",
  ),
  approx: l("oko", "approx.", "ca.", "около"),
  mapTitle: l("Mapa", "Map", "Karte", "Карта"),
  checkInFrom: l("Prijava od", "Check-in from", "Check-in ab", "Заезд с"),
  checkOutBy: l("Odjava do", "Check-out by", "Check-out bis", "Выезд до"),
  hotel: l("Hotel", "Hotel", "Hotel", "Отель"),
  from: l("od", "from", "ab", "от"),
  perNight: l("po noći", "per night", "pro Nacht", "за ночь"),
  withBreakfast: l("sa doručkom", "with breakfast", "mit Frühstück", "с завтраком"),
  withoutBreakfast: l("bez doručka", "without breakfast", "ohne Frühstück", "без завтрака"),
  ratesTitle: l("Cene po noći", "Nightly rates", "Preise pro Nacht", "Цены за ночь"),
  onRequest: l("Cena na upit", "Rate on request", "Preis auf Anfrage", "Цена по запросу"),
  ratesNote: l(
    "Cene su izražene u evrima, po noći, za ceo smeštaj.",
    "Rates are in euros, per night, for the whole room.",
    "Preise in Euro, pro Nacht, für die gesamte Unterkunft.",
    "Цены указаны в евро за ночь за весь номер.",
  ),
  landline: l("Fiksni telefon", "Landline", "Festnetz", "Городской телефон"),
  mobile: l("Mobilni · WhatsApp · Viber · Telegram", "Mobile · WhatsApp · Viber · Telegram", "Mobil · WhatsApp · Viber · Telegram", "Мобильный · WhatsApp · Viber · Telegram"),
  messageUs: l("Pišite nam na WhatsApp", "Message us on WhatsApp", "Schreiben Sie uns auf WhatsApp", "Напишите нам в WhatsApp"),
  whatsappGreeting: l(
    "Poštovani, zanima me smeštaj u hotelu Bali Colosseum.",
    "Hello, I would like to enquire about a stay at Bali Colosseum Hotel.",
    "Guten Tag, ich interessiere mich für einen Aufenthalt im Bali Colosseum Hotel.",
    "Здравствуйте, меня интересует проживание в отеле Bali Colosseum.",
  ),
  photos: l("fotografije", "photos", "Fotos", "фото"),
  pickerTitle: l("Izaberite jezik i valutu", "Select language and currency", "Sprache und Währung wählen", "Выберите язык и валюту"),
  language: l("Jezik", "Language", "Sprache", "Язык"),
  currency: l("Valuta", "Currency", "Währung", "Валюта"),
  confirm: l("Potvrdi", "Confirm", "Bestätigen", "Подтвердить"),
};

export const footer = {
  tagline: l(
    "Wellness & spa hotel sa četiri zvezdice u Zemunu, petnaest minuta od aerodroma Nikola Tesla i EXPO 2027.",
    "A four-star wellness & spa hotel in Zemun, fifteen minutes from Nikola Tesla Airport and EXPO 2027.",
    "Ein Vier-Sterne-Wellness- & Spa-Hotel in Zemun, fünfzehn Minuten vom Flughafen Nikola Tesla und der EXPO 2027 entfernt.",
    "Четырёхзвёздочный велнес- и спа-отель в Земуне, в пятнадцати минутах от аэропорта имени Николы Теслы и EXPO 2027.",
  ),
  explore: l("Hotel", "Hotel", "Hotel", "Отель"),
  contact: l("Kontakt", "Contact", "Kontakt", "Контакты"),
  info: l("Informacije", "Information", "Informationen", "Информация"),
  checkInOut: l(
    "Prijava od 13:00, odjava do 11:00",
    "Check-in from 1 pm, check-out by 11 am",
    "Check-in ab 13:00, Check-out bis 11:00",
    "Заезд с 13:00, выезд до 11:00",
  ),
  wifi: l("Besplatan bežični internet", "Complimentary Wi-Fi", "Kostenfreies WLAN", "Бесплатный Wi-Fi"),
  pets: l("Kućni ljubimci su dobrodošli", "Pets are welcome", "Haustiere sind willkommen", "Домашние животные приветствуются"),
  rights: l("Sva prava zadržana.", "All rights reserved.", "Alle Rechte vorbehalten.", "Все права защищены."),
};

export const meta = {
  siteTitle: l(
    "Wellness & spa hotel u Beogradu",
    "Wellness & spa hotel in Belgrade",
    "Wellness- & Spa-Hotel in Belgrad",
    "Велнес- и спа-отель в Белграде",
  ),
  siteDescription: l(
    "Hotel Bali Colosseum, wellness & spa hotel sa četiri zvezdice u Beogradu (Zemun, Altina): dva unutrašnja bazena, sauna, đakuzi, 37 individualno uređenih soba i apartmana, restoran. Petnaest minuta od aerodroma i EXPO 2027.",
    "Bali Colosseum Hotel, a four-star wellness & spa hotel in Belgrade (Zemun, Altina): two indoor pools, sauna, jacuzzi, 37 individually designed rooms and suites, restaurant. Fifteen minutes from the airport and EXPO 2027.",
    "Bali Colosseum Hotel, ein Vier-Sterne-Wellness- & Spa-Hotel in Belgrad (Zemun, Altina): zwei Innenpools, Sauna, Whirlpool, 37 individuell gestaltete Zimmer und Suiten, Restaurant. Fünfzehn Minuten zum Flughafen und zur EXPO 2027.",
    "Отель Bali Colosseum — четырёхзвёздочный велнес- и спа-отель в Белграде (Земун, Алтина): два крытых бассейна, сауна, джакузи, 37 индивидуально оформленных номеров, ресторан. Пятнадцать минут до аэропорта и EXPO 2027.",
  ),
  homeDescription: l(
    "Hotel Bali Colosseum nalazi se u Beogradu, u Zemunu, u naselju Altina. Wellness centar sa dva bazena, saunom i đakuzijem, restoran, banket sala i 37 individualno uređenih soba. Petnaest minuta od aerodroma Nikola Tesla i EXPO 2027.",
    "Bali Colosseum Hotel is located in Belgrade, in Zemun's Altina neighbourhood. A wellness centre with two pools, sauna and jacuzzi, a restaurant, a banquet hall and 37 individually designed rooms. Fifteen minutes from Nikola Tesla Airport and EXPO 2027.",
    "Das Bali Colosseum Hotel liegt in Belgrad, im Viertel Altina in Zemun. Wellnessbereich mit zwei Pools, Sauna und Whirlpool, Restaurant, Bankettsaal und 37 individuell gestaltete Zimmer. Fünfzehn Minuten vom Flughafen Nikola Tesla und der EXPO 2027.",
    "Отель Bali Colosseum расположен в Белграде, в районе Алтина в Земуне. Велнес-центр с двумя бассейнами, сауной и джакузи, ресторан, банкетный зал и 37 индивидуально оформленных номеров. Пятнадцать минут до аэропорта имени Николы Теслы и EXPO 2027.",
  ),
};

export const home = {
  heroKicker: l("Beograd · Zemun · Altina", "Belgrade · Zemun · Altina", "Belgrad · Zemun · Altina", "Белград · Земун · Алтина"),
  heroTitle: l("Bali Colosseum", "Bali Colosseum", "Bali Colosseum", "Bali Colosseum"),
  heroSub: l(
    "Wellness & spa hotel sa četiri zvezdice",
    "Four-star wellness & spa hotel",
    "Vier-Sterne-Wellness- & Spa-Hotel",
    "Четырёхзвёздочный велнес- и спа-отель",
  ),
  introTitle: l("Dobro došli u hotel Bali Colosseum", "Welcome to Bali Colosseum Hotel", "Willkommen im Bali Colosseum Hotel", "Добро пожаловать в отель Bali Colosseum"),
  introText: l(
    "Hotel Bali Colosseum smešten je u Beogradu, u Zemunu, u mirnom naselju Altina. Raskošno uređeni enterijeri, wellness centar sa dva unutrašnja bazena i pažljiva, lična usluga čine da svaki boravak postane doživljaj za sebe. Svaka od trideset sedam smeštajnih jedinica uređena je drugačije, sa posebnom pažnjom prema detaljima.",
    "Bali Colosseum Hotel is located in Belgrade, in the Zemun district, within the quiet neighbourhood of Altina. Lavishly designed interiors, a wellness centre with two indoor pools and attentive, personal service make every stay an experience of its own. Each of our thirty-seven rooms and suites is individually designed, with particular attention to detail.",
    "Das Bali Colosseum Hotel liegt in Belgrad, im Stadtteil Zemun, im ruhigen Viertel Altina. Aufwendig gestaltete Interieurs, ein Wellnessbereich mit zwei Innenpools und ein aufmerksamer, persönlicher Service machen jeden Aufenthalt zu einem besonderen Erlebnis. Jedes unserer siebenunddreißig Zimmer und Suiten ist individuell eingerichtet, mit besonderer Liebe zum Detail.",
    "Отель Bali Colosseum расположен в Белграде, в районе Земун, в тихом квартале Алтина. Роскошные интерьеры, велнес-центр с двумя крытыми бассейнами и внимательный персональный сервис превращают каждое пребывание в особое впечатление. Каждый из тридцати семи номеров и люксов оформлен индивидуально, с особым вниманием к деталям.",
  ),
  stats: [
    { value: "37", label: l("soba i apartmana", "rooms & suites", "Zimmer & Suiten", "номеров и люксов") },
    { value: "4★", label: l("hotel", "hotel", "Hotel", "отель") },
    { value: "15'", label: l("do aerodroma", "to the airport", "zum Flughafen", "до аэропорта") },
    { value: "15'", label: l("do EXPO 2027", "to EXPO 2027", "zur EXPO 2027", "до EXPO 2027") },
  ],
  welcomeKicker: l("Recepcija i lobi", "Reception & lobby", "Rezeption & Lobby", "Ресепшен и лобби"),
  welcomeTitle: l("Dobrodošlica koja se pamti", "A welcome to remember", "Ein Empfang, der in Erinnerung bleibt", "Встреча, которая запоминается"),
  welcomeText: l(
    "Vaš boravak počinje u lobiju, među tapaciranim stubovima, ručno izrađenim detaljima i maketama starih jedrenjaka. Recepcija Vam stoji na raspolaganju dvadeset četiri sata dnevno, a naše osoblje rado će se pobrinuti za transfer, rezervaciju stola u restoranu ili termin u spa centru.",
    "Your stay begins in the lobby, among upholstered columns, handcrafted details and models of old sailing ships. Reception is at your disposal twenty-four hours a day, and our staff will gladly arrange your transfer, a table in the restaurant or a time in the spa.",
    "Ihr Aufenthalt beginnt in der Lobby, zwischen gepolsterten Säulen, handgefertigten Details und Modellen alter Segelschiffe. Die Rezeption steht Ihnen rund um die Uhr zur Verfügung, und unser Team kümmert sich gern um Ihren Transfer, einen Tisch im Restaurant oder einen Termin im Spa.",
    "Ваше пребывание начинается в лобби, среди обитых колонн, деталей ручной работы и моделей старинных парусников. Ресепшен работает круглосуточно, и наши сотрудники с удовольствием организуют трансфер, забронируют столик в ресторане или время в спа.",
  ),
  offersTitle: l("Posebne ponude", "Special offers", "Besondere Angebote", "Специальные предложения"),
  offersText: l(
    "Pažljivo osmišljeni paketi za romantični vikend, porodični odmor ili dan posvećen wellnessu.",
    "Thoughtfully curated packages for a romantic weekend, a family break or a day devoted to wellness.",
    "Sorgfältig zusammengestellte Pakete für ein romantisches Wochenende, einen Familienurlaub oder einen Tag ganz im Zeichen von Wellness.",
    "Продуманные пакеты для романтических выходных, семейного отдыха или дня, посвящённого велнесу.",
  ),
  roomsTitle: l("Sobe i apartmani", "Rooms & Suites", "Zimmer & Suiten", "Номера и люксы"),
  roomsText: l(
    "Trideset sedam smeštajnih jedinica, od kojih nijedna nije ista. Od elegantnih dvokrevetnih soba do raskošnih apartmana sa sopstvenom saunom i đakuzijem, svaki prostor ima svoj karakter.",
    "Thirty-seven rooms and suites, no two alike. From elegant double rooms to lavish suites with a private sauna and jacuzzi, every space has a character of its own.",
    "Siebenunddreißig Zimmer und Suiten, keines gleicht dem anderen. Vom eleganten Doppelzimmer bis zur großzügigen Suite mit eigener Sauna und Whirlpool hat jeder Raum seinen eigenen Charakter.",
    "Тридцать семь номеров и люксов, среди которых нет двух одинаковых. От элегантных двухместных номеров до роскошных люксов с собственной сауной и джакузи — у каждого пространства свой характер.",
  ),
  wellnessTitle: l("Dva bazena, jedan svet mira", "Two pools, one world of calm", "Zwei Pools, eine Welt der Ruhe", "Два бассейна — один мир покоя"),
  wellnessText: l(
    "Wellness centar hotela obuhvata dva unutrašnja grejana bazena, jedan pod oslikanim nebom, a drugi u ambijentu pećine sa slapom, kao i saunu, đakuzi i prostor za masažu. Za ljubitelje aktivnog odmora tu je i teretana sa profesionalnim bokserskim ringom.",
    "The hotel's wellness centre includes two heated indoor pools, one beneath a painted sky and the other set in a grotto with a waterfall, along with a sauna, a jacuzzi and massage rooms. For those who prefer an active break, there is also a gym with a professional boxing ring.",
    "Der Wellnessbereich des Hotels umfasst zwei beheizte Innenpools, einen unter einem gemalten Himmel und einen in einer Grotte mit Wasserfall, dazu Sauna, Whirlpool und Massageräume. Wer es aktiver mag, findet einen Fitnessraum mit professionellem Boxring.",
    "Велнес-центр отеля включает два крытых бассейна с подогревом, один под расписным небом, другой в гроте с водопадом, а также сауну, джакузи и массажные кабинеты. Для любителей активного отдыха есть тренажёрный зал с профессиональным боксёрским рингом.",
  ),
  diningTitle: l("Gastronomija u toplom ambijentu", "Fine dining in a warm setting", "Genuss in warmem Ambiente", "Кухня в тёплой атмосфере"),
  diningText: l(
    "Restoran hotela Bali Colosseum spaja domaću tradiciju i savremenu kuhinju u ambijentu uz kamin. Dan počinje bogatim doručkom, a završava se večerom uz pažljivo odabrana vina. Bar uz bazen i lobi idealni su za kafu ili koktel u opuštenoj atmosferi.",
    "The restaurant at Bali Colosseum brings together local tradition and contemporary cuisine in a setting warmed by an open fire. The day begins with a generous breakfast and ends with dinner accompanied by carefully selected wines. The pool bar and the lobby are perfect for a coffee or a cocktail in a relaxed atmosphere.",
    "Das Restaurant des Bali Colosseum verbindet heimische Tradition mit moderner Küche in einem Ambiente am Kamin. Der Tag beginnt mit einem reichhaltigen Frühstück und endet mit einem Abendessen und sorgfältig ausgewählten Weinen. Poolbar und Lobby laden zu Kaffee oder Cocktail in entspannter Atmosphäre ein.",
    "Ресторан отеля Bali Colosseum сочетает местные традиции и современную кухню в атмосфере у камина. День начинается с щедрого завтрака и завершается ужином с тщательно подобранными винами. Бар у бассейна и лобби идеально подходят для чашки кофе или коктейля в непринуждённой обстановке.",
  ),
  eventsTitle: l("Proslave i poslovni događaji", "Celebrations & business events", "Feiern & Geschäftsveranstaltungen", "Праздники и деловые мероприятия"),
  eventsText: l(
    "Banket sala, sala za sastanke i mogućnost smeštaja gostiju čine hotel Bali Colosseum pouzdanim izborom za venčanja, krštenja, jubileje, poslovne sastanke i team building programe.",
    "A banquet hall, a meeting room and accommodation for your guests make Bali Colosseum a dependable choice for weddings, christenings, anniversaries, business meetings and team-building programmes.",
    "Bankettsaal, Besprechungsraum und Übernachtungsmöglichkeiten für Ihre Gäste machen das Bali Colosseum zur verlässlichen Wahl für Hochzeiten, Taufen, Jubiläen, Geschäftstreffen und Teambuilding.",
    "Банкетный зал, переговорная и возможность разместить гостей делают Bali Colosseum надёжным выбором для свадеб, крестин, юбилеев, деловых встреч и тимбилдинга.",
  ),
  locationTitle: l("Lokacija", "Location", "Lage", "Расположение"),
  locationText: l(
    "Hotel se nalazi na Ugrinovačkom putu, u naselju Altina u Zemunu, u mirnom delu grada, a ipak na svega nekoliko minuta od zemunskog keja i Gardoša. Aerodrom Nikola Tesla i kompleks EXPO 2027 udaljeni su oko petnaest minuta vožnje, a centar Beograda dvadesetak.",
    "The hotel stands on Ugrinovački put in Altina, Zemun, a quiet part of the city that is nonetheless only minutes from the Zemun quay and Gardoš Tower. Nikola Tesla Airport and the EXPO 2027 site are about fifteen minutes away by car, and central Belgrade about twenty.",
    "Das Hotel liegt an der Ugrinovački put in Altina, Zemun, in einem ruhigen Teil der Stadt und dennoch nur wenige Minuten vom Kai von Zemun und dem Gardoš-Turm entfernt. Den Flughafen Nikola Tesla und das Gelände der EXPO 2027 erreichen Sie in rund fünfzehn Minuten mit dem Auto, das Zentrum Belgrads in etwa zwanzig.",
    "Отель расположен на улице Угриновачки пут в районе Алтина, Земун, в спокойной части города и всего в нескольких минутах от набережной Земуна и башни Гардош. До аэропорта имени Николы Теслы и территории EXPO 2027 около пятнадцати минут на машине, до центра Белграда около двадцати.",
  ),
  distancesTitle: l("Udaljenosti", "Distances", "Entfernungen", "Расстояния"),
  galleryTitle: l("Galerija", "Gallery", "Galerie", "Галерея"),
  ctaTitle: l("Rezervišite Vaš boravak", "Reserve your stay", "Reservieren Sie Ihren Aufenthalt", "Забронируйте пребывание"),
  ctaText: l(
    "Naša recepcija Vam stoji na raspolaganju dvadeset četiri sata dnevno, telefonom ili putem WhatsApp, Viber i Telegram poruka, i rado će Vam pomoći pri izboru smeštaja.",
    "Our reception is at your disposal twenty-four hours a day, by phone or via WhatsApp, Viber and Telegram, and will be pleased to help you choose your accommodation.",
    "Unsere Rezeption steht Ihnen rund um die Uhr zur Verfügung, telefonisch oder über WhatsApp, Viber und Telegram, und berät Sie gern bei der Wahl Ihres Zimmers.",
    "Наш ресепшен работает круглосуточно, по телефону или в WhatsApp, Viber и Telegram, и с удовольствием поможет Вам выбрать номер.",
  ),
};

export const pages = {
  rooms: {
    title: l("Sobe i apartmani", "Rooms & Suites", "Zimmer & Suiten", "Номера и люксы"),
    kicker: l("Smeštaj", "Accommodation", "Unterkunft", "Размещение"),
    intro: l(
      "Svaka od trideset sedam smeštajnih jedinica hotela Bali Colosseum uređena je u sopstvenom stilu, od klasičnih dvokrevetnih soba do apartmana sa privatnom saunom, đakuzijem ili kuhinjom. Sve sobe opremljene su klima-uređajem, kupatilom, kućnim ogrtačima i besplatnim bežičnim internetom. Kućni ljubimci su dobrodošli.",
      "Each of the thirty-seven rooms and suites at Bali Colosseum is designed in its own style, from classic double rooms to suites with a private sauna, jacuzzi or kitchen. All rooms feature air conditioning, a private bathroom, bathrobes and complimentary Wi-Fi. Pets are welcome.",
      "Jede der siebenunddreißig Wohneinheiten im Bali Colosseum ist in ihrem eigenen Stil eingerichtet, vom klassischen Doppelzimmer bis zur Suite mit eigener Sauna, Whirlpool oder Küche. Alle Zimmer verfügen über Klimaanlage, eigenes Bad, Bademäntel und kostenfreies WLAN. Haustiere sind willkommen.",
      "Каждый из тридцати семи номеров отеля Bali Colosseum оформлен в собственном стиле, от классических двухместных номеров до люксов с собственной сауной, джакузи или кухней. Во всех номерах есть кондиционер, ванная комната, халаты и бесплатный Wi-Fi. Домашние животные приветствуются.",
    ),
    typesTitle: l("Kategorije smeštaja", "Room categories", "Zimmerkategorien", "Категории номеров"),
    bathroomsTitle: l("Kupatila", "Bathrooms", "Badezimmer", "Ванные комнаты"),
    metaDescription: l(
      "Sobe i apartmani hotela Bali Colosseum u Zemunu: 37 individualno uređenih smeštajnih jedinica, od dvokrevetnih soba do apartmana sa saunom, đakuzijem i privatnim bazenom.",
      "Rooms and suites at Bali Colosseum Hotel in Zemun: 37 individually designed units, from double rooms to suites with sauna, jacuzzi and a private pool.",
      "Zimmer und Suiten im Bali Colosseum Hotel in Zemun: 37 individuell gestaltete Einheiten, vom Doppelzimmer bis zur Suite mit Sauna, Whirlpool und privatem Pool.",
      "Номера и люксы отеля Bali Colosseum в Земуне: 37 индивидуально оформленных номеров, от двухместных до люксов с сауной, джакузи и собственным бассейном.",
    ),
  },
  wellness: {
    title: l("Wellness & Spa", "Wellness & Spa", "Wellness & Spa", "Велнес и спа"),
    kicker: l("Mesto potpunog predaha", "A place of complete repose", "Ein Ort der vollkommenen Ruhe", "Место полного отдыха"),
    intro: l(
      "Wellness centar hotela Bali Colosseum zamišljen je kao mesto potpunog predaha. Dva unutrašnja grejana bazena, sauna, đakuzi i prostor za masaže dostupni su tokom cele godine, nezavisno od vremena napolju. Kućni ogrtač, peškiri i papuče obezbeđeni su za sve goste.",
      "The wellness centre at Bali Colosseum is conceived as a place of complete repose. Two heated indoor pools, a sauna, a jacuzzi and massage rooms are open all year round, whatever the weather outside. Bathrobes, towels and slippers are provided for every guest.",
      "Der Wellnessbereich des Bali Colosseum ist als Ort vollkommener Erholung gedacht. Zwei beheizte Innenpools, Sauna, Whirlpool und Massageräume stehen Ihnen das ganze Jahr über zur Verfügung, unabhängig vom Wetter. Bademantel, Handtücher und Hausschuhe liegen für jeden Gast bereit.",
      "Велнес-центр отеля Bali Colosseum задуман как место полного отдыха. Два крытых бассейна с подогревом, сауна, джакузи и массажные кабинеты открыты круглый год, независимо от погоды. Халаты, полотенца и тапочки предоставляются каждому гостю.",
    ),
    featuresTitle: l("Sadržaji", "Facilities", "Ausstattung", "Удобства"),
    features: [
      {
        title: l("Bazen pod nebom", "Pool beneath the sky", "Pool unter dem Himmel", "Бассейн под небом"),
        text: l(
          "Grejani unutrašnji bazen pod oslikanim nebom, sa ležaljkama i barom.",
          "A heated indoor pool beneath a painted sky, with loungers and a bar.",
          "Beheizter Innenpool unter einem gemalten Himmel, mit Liegen und Bar.",
          "Крытый бассейн с подогревом под расписным небом, с шезлонгами и баром.",
        ),
      },
      {
        title: l("Bazen u pećini", "Grotto pool", "Grottenpool", "Бассейн-грот"),
        text: l(
          "Bazen u ambijentu pećine sa stalaktitima, slapom i đakuzijem.",
          "A pool set in a grotto with stalactites, a waterfall and a jacuzzi.",
          "Ein Pool in einer Grotte mit Stalaktiten, Wasserfall und Whirlpool.",
          "Бассейн в гроте со сталактитами, водопадом и джакузи.",
        ),
      },
      {
        title: l("Sauna", "Sauna", "Sauna", "Сауна"),
        text: l(
          "Tradicionalni ritual toplote za opuštanje mišića i mir uma.",
          "A traditional heat ritual to relax the muscles and calm the mind.",
          "Ein traditionelles Wärmeritual, das die Muskeln entspannt und den Geist beruhigt.",
          "Традиционный тепловой ритуал, расслабляющий мышцы и успокаивающий разум.",
        ),
      },
      {
        title: l("Masaže i tretmani", "Massages & treatments", "Massagen & Anwendungen", "Массаж и процедуры"),
        text: l(
          "Relaks masaže i tretmani lica i tela, uz prethodnu rezervaciju.",
          "Relaxing massages and face and body treatments, by prior reservation.",
          "Entspannungsmassagen sowie Gesichts- und Körperbehandlungen nach Voranmeldung.",
          "Расслабляющий массаж, процедуры для лица и тела по предварительной записи.",
        ),
      },
      {
        title: l("Teretana i bokserski ring", "Gym & boxing ring", "Fitness & Boxring", "Зал и боксёрский ринг"),
        text: l(
          "Profesionalni ring, džakovi, trake za trčanje i slobodni tegovi.",
          "A professional ring, punch bags, treadmills and free weights.",
          "Ein professioneller Ring, Sandsäcke, Laufbänder und freie Gewichte.",
          "Профессиональный ринг, груши, беговые дорожки и свободные веса.",
        ),
      },
      {
        title: l("Privatni spa", "Private spa", "Privates Spa", "Приватный спа"),
        text: l(
          "Apartmani sa sopstvenom saunom i đakuzijem, za potpunu privatnost.",
          "Suites with their own sauna and jacuzzi, for complete privacy.",
          "Suiten mit eigener Sauna und Whirlpool für vollkommene Privatsphäre.",
          "Люксы с собственной сауной и джакузи для полной приватности.",
        ),
      },
    ],
    gymKicker: l("Teretana", "Gym", "Fitness", "Тренажёрный зал"),
    gymTitle: l(
      "Profesionalni bokserski ring u hotelu",
      "A professional boxing ring within the hotel",
      "Ein professioneller Boxring im Hotel",
      "Профессиональный боксёрский ринг в отеле",
    ),
    gymText: l(
      "Retkost među hotelima: teretana sa profesionalnim bokserskim ringom, džakovima, trakama za trčanje i tegovima, nad kojom se uzdiže galerija. Nakon treninga, bazen i sauna su na svega nekoliko koraka.",
      "A rarity among hotels: a gym with a professional boxing ring, punch bags, treadmills and weights, overlooked by a gallery. After your workout, the pool and sauna are just a few steps away.",
      "Eine Seltenheit unter Hotels: ein Fitnessraum mit professionellem Boxring, Sandsäcken, Laufbändern und Gewichten, überblickt von einer Galerie. Nach dem Training sind Pool und Sauna nur wenige Schritte entfernt.",
      "Редкость для отеля: тренажёрный зал с профессиональным боксёрским рингом, грушами, беговыми дорожками и весами, над которым расположена галерея. После тренировки бассейн и сауна всего в нескольких шагах.",
    ),
    dayPassKicker: l("Dnevni spa", "Spa day pass", "Spa-Tageskarte", "Дневной спа"),
    dayPassTitle: l(
      "Wellness i za goste van hotela",
      "Wellness for non-resident guests",
      "Wellness auch für externe Gäste",
      "Велнес для гостей, не проживающих в отеле",
    ),
    dayPassText: l(
      "Wellness centar dostupan je i gostima koji ne borave u hotelu. Rezervišite dnevni termin za bazene, saunu i đakuzi, uz mogućnost masaže.",
      "The wellness centre is also open to guests not staying at the hotel. Reserve a day session for the pools, sauna and jacuzzi, with a massage available on request.",
      "Der Wellnessbereich steht auch Gästen offen, die nicht im Hotel übernachten. Reservieren Sie einen Tagesbesuch für Pools, Sauna und Whirlpool, auf Wunsch mit Massage.",
      "Велнес-центр открыт и для гостей, не проживающих в отеле. Забронируйте дневное посещение бассейнов, сауны и джакузи, массаж по желанию.",
    ),
    metaDescription: l(
      "Wellness centar hotela Bali Colosseum u Zemunu: dva unutrašnja grejana bazena, sauna, đakuzi, masaže, teretana sa bokserskim ringom i dnevni spa paketi.",
      "The wellness centre at Bali Colosseum Hotel in Zemun: two heated indoor pools, sauna, jacuzzi, massages, a gym with a boxing ring and spa day passes.",
      "Wellnessbereich des Bali Colosseum Hotel in Zemun: zwei beheizte Innenpools, Sauna, Whirlpool, Massagen, Fitnessraum mit Boxring und Spa-Tageskarten.",
      "Велнес-центр отеля Bali Colosseum в Земуне: два крытых бассейна с подогревом, сауна, джакузи, массаж, тренажёрный зал с рингом и дневные спа-пакеты.",
    ),
  },
  dining: {
    title: l("Restoran i bar", "Restaurant & Bar", "Restaurant & Bar", "Ресторан и бар"),
    kicker: l("Gastronomija", "Dining", "Gastronomie", "Гастрономия"),
    intro: l(
      "U restoranu hotela Bali Colosseum domaća tradicija susreće savremenu kuhinju. Ambijent uz kamin, pažljivo postavljeni stolovi i izbor vina čine ga pravim mestom za poslovni ručak, porodičnu večeru ili večeru udvoje.",
      "In the restaurant at Bali Colosseum, local tradition meets contemporary cuisine. A setting by the fire, carefully laid tables and a selection of wines make it the right place for a business lunch, a family dinner or dinner for two.",
      "Im Restaurant des Bali Colosseum trifft heimische Tradition auf moderne Küche. Das Ambiente am Kamin, sorgfältig gedeckte Tische und eine Auswahl an Weinen machen es zum passenden Ort für ein Geschäftsessen, ein Familienessen oder ein Abendessen zu zweit.",
      "В ресторане отеля Bali Colosseum местные традиции встречаются с современной кухней. Атмосфера у камина, тщательно сервированные столы и подборка вин делают его подходящим местом для делового обеда, семейного ужина или ужина вдвоём.",
    ),
    venues: [
      {
        title: l("Restoran", "Restaurant", "Restaurant", "Ресторан"),
        text: l(
          "Domaća i savremena kuhinja od sezonskih namirnica. Doručak se služi svakog jutra, uz vegetarijanske, veganske, bezglutenske i halal opcije na zahtev.",
          "Local and contemporary cuisine prepared from seasonal produce. Breakfast is served every morning, with vegetarian, vegan, gluten-free and halal options on request.",
          "Heimische und moderne Küche aus saisonalen Zutaten. Das Frühstück wird jeden Morgen serviert, auf Wunsch mit vegetarischen, veganen, glutenfreien und Halal-Optionen.",
          "Местная и современная кухня из сезонных продуктов. Завтрак подаётся каждое утро, по запросу с вегетарианскими, веганскими, безглютеновыми и халяль-вариантами.",
        ),
      },
      {
        title: l("Bar uz bazen", "Pool bar", "Poolbar", "Бар у бассейна"),
        text: l(
          "Kafa, sveže ceđeni sokovi, kokteli i lagana jela, u neposrednoj blizini bazena.",
          "Coffee, freshly squeezed juices, cocktails and light dishes, right beside the pool.",
          "Kaffee, frisch gepresste Säfte, Cocktails und leichte Speisen direkt am Pool.",
          "Кофе, свежевыжатые соки, коктейли и лёгкие блюда прямо у бассейна.",
        ),
      },
      {
        title: l("Lobi", "Lobby", "Lobby", "Лобби"),
        text: l(
          "Elegantan prostor za jutarnju kafu, poslovni sastanak ili piće na kraju dana.",
          "An elegant setting for a morning coffee, a business meeting or a drink at the end of the day.",
          "Ein eleganter Ort für den Morgenkaffee, ein Geschäftstreffen oder einen Drink am Abend.",
          "Элегантное пространство для утреннего кофе, деловой встречи или бокала в конце дня.",
        ),
      },
      {
        title: l("Usluga u sobi", "Room service", "Zimmerservice", "Обслуживание в номере"),
        text: l(
          "Doručak ili večera u privatnosti Vaše sobe, uz jedan poziv recepciji.",
          "Breakfast or dinner in the privacy of your room, with a single call to reception.",
          "Frühstück oder Abendessen in der Privatsphäre Ihres Zimmers, mit einem Anruf an der Rezeption.",
          "Завтрак или ужин в уединении Вашего номера, достаточно одного звонка на ресепшен.",
        ),
      },
    ],
    metaDescription: l(
      "Restoran, bar uz bazen i lobi hotela Bali Colosseum u Zemunu. Doručak, ručak, večera i usluga u sobi.",
      "Restaurant, pool bar and lobby at Bali Colosseum Hotel in Zemun. Breakfast, lunch, dinner and room service.",
      "Restaurant, Poolbar und Lobby im Bali Colosseum Hotel in Zemun. Frühstück, Mittag- und Abendessen sowie Zimmerservice.",
      "Ресторан, бар у бассейна и лобби отеля Bali Colosseum в Земуне. Завтрак, обед, ужин и обслуживание в номере.",
    ),
  },
  events: {
    title: l("Događaji i proslave", "Events & celebrations", "Veranstaltungen & Feiern", "Мероприятия и праздники"),
    kicker: l("Trenuci vredni slavlja", "Moments worth celebrating", "Momente, die es wert sind, gefeiert zu werden", "Моменты, достойные праздника"),
    intro: l(
      "Od intimnih porodičnih proslava do poslovnih skupova, naš tim brine o svakom detalju, od menija i dekoracije do smeštaja Vaših gostiju.",
      "From intimate family celebrations to business gatherings, our team takes care of every detail, from the menu and decoration to accommodation for your guests.",
      "Von der kleinen Familienfeier bis zum Geschäftstreffen kümmert sich unser Team um jedes Detail, vom Menü und der Dekoration bis zur Unterbringung Ihrer Gäste.",
      "От камерных семейных праздников до деловых встреч наша команда позаботится о каждой детали, от меню и оформления до размещения Ваших гостей.",
    ),
    types: [
      {
        title: l("Venčanja", "Weddings", "Hochzeiten", "Свадьбы"),
        text: l(
          "Banket sala, apartman za mladence i wellness pre ceremonije, za dan bez ijedne brige.",
          "A banquet hall, a bridal suite and wellness before the ceremony, for a day entirely free of worry.",
          "Bankettsaal, Hochzeitssuite und Wellness vor der Zeremonie, für einen Tag ohne jede Sorge.",
          "Банкетный зал, люкс для молодожёнов и велнес перед церемонией, для дня без забот.",
        ),
      },
      {
        title: l("Porodične proslave", "Family celebrations", "Familienfeiern", "Семейные праздники"),
        text: l(
          "Krštenja, rođendani i jubileji, uz meni prilagođen Vašim željama.",
          "Christenings, birthdays and anniversaries, with a menu tailored to your wishes.",
          "Taufen, Geburtstage und Jubiläen, mit einem Menü nach Ihren Wünschen.",
          "Крестины, дни рождения и юбилеи с меню, составленным по Вашим пожеланиям.",
        ),
      },
      {
        title: l("Poslovni sastanci", "Business meetings", "Geschäftstreffen", "Деловые встречи"),
        text: l(
          "Sala za sastanke, bežični internet i kafe pauze, u blizini aerodroma, Beogradskog sajma i EXPO 2027.",
          "A meeting room, Wi-Fi and coffee breaks, close to the airport, the Belgrade Fair and EXPO 2027.",
          "Besprechungsraum, WLAN und Kaffeepausen, nahe Flughafen, Belgrader Messe und EXPO 2027.",
          "Переговорная, Wi-Fi и кофе-брейки рядом с аэропортом, Белградской ярмаркой и EXPO 2027.",
        ),
      },
      {
        title: l("Team building", "Team building", "Teambuilding", "Тимбилдинг"),
        text: l(
          "Radni deo programa, a zatim bazen, sauna, teretana i zajednička večera.",
          "The working part of the programme, followed by the pool, sauna, gym and a dinner together.",
          "Der Arbeitsteil des Programms, danach Pool, Sauna, Fitnessraum und ein gemeinsames Abendessen.",
          "Рабочая часть программы, а затем бассейн, сауна, тренажёрный зал и общий ужин.",
        ),
      },
    ],
    planKicker: l("Organizacija", "Planning", "Planung", "Организация"),
    planTitle: l("Planirajmo zajedno Vaš događaj", "Let us plan your event together", "Planen wir Ihre Veranstaltung gemeinsam", "Спланируем Ваше мероприятие вместе"),
    planText: l(
      "Pošaljite nam datum, broj gostiju i vrstu događaja, a mi ćemo pripremiti predlog menija, raspored sale i ponudu za smeštaj Vaših gostiju.",
      "Send us the date, the number of guests and the type of event, and we will prepare a menu proposal, a room layout and an accommodation offer for your guests.",
      "Teilen Sie uns Datum, Gästezahl und Art der Veranstaltung mit, und wir erstellen einen Menüvorschlag, einen Raumplan und ein Übernachtungsangebot für Ihre Gäste.",
      "Сообщите нам дату, количество гостей и формат мероприятия, и мы подготовим предложение по меню, рассадке и размещению Ваших гостей.",
    ),
    metaDescription: l(
      "Banket sala i sala za sastanke u hotelu Bali Colosseum u Zemunu: venčanja, krštenja, jubileji, poslovni sastanci i team building.",
      "Banquet hall and meeting room at Bali Colosseum Hotel in Zemun: weddings, christenings, anniversaries, business meetings and team building.",
      "Bankettsaal und Besprechungsraum im Bali Colosseum Hotel in Zemun: Hochzeiten, Taufen, Jubiläen, Geschäftstreffen und Teambuilding.",
      "Банкетный зал и переговорная в отеле Bali Colosseum в Земуне: свадьбы, крестины, юбилеи, деловые встречи и тимбилдинг.",
    ),
  },
  offers: {
    title: l("Posebne ponude", "Special offers", "Besondere Angebote", "Специальные предложения"),
    kicker: l("Ponude", "Offers", "Angebote", "Предложения"),
    intro: l(
      "Paketi osmišljeni za odmor, romantiku, porodicu i poslovna putovanja. Sve ponude moguće je prilagoditi Vašim željama. Pošaljite nam upit sa željenim datumima.",
      "Packages designed for leisure, romance, family and business travel. Every offer can be tailored to your wishes. Simply send us an enquiry with your preferred dates.",
      "Pakete für Erholung, Romantik, Familie und Geschäftsreisen. Jedes Angebot lässt sich Ihren Wünschen anpassen. Senden Sie uns einfach eine Anfrage mit Ihren Wunschdaten.",
      "Пакеты для отдыха, романтики, семьи и деловых поездок. Любое предложение можно адаптировать к Вашим пожеланиям. Просто отправьте нам запрос с желаемыми датами.",
    ),
    metaDescription: l(
      "Posebne ponude hotela Bali Colosseum: wellness vikend, romantični vikend, dnevni spa, porodični odmor i poslovni boravak.",
      "Special offers at Bali Colosseum Hotel: wellness weekend, romantic weekend, spa day pass, family break and business stay.",
      "Besondere Angebote im Bali Colosseum Hotel: Wellness-Wochenende, romantisches Wochenende, Spa-Tageskarte, Familienurlaub und Geschäftsaufenthalt.",
      "Специальные предложения отеля Bali Colosseum: велнес-выходные, романтические выходные, дневной спа, семейный отдых и деловая поездка.",
    ),
  },
  gallery: {
    title: l("Galerija", "Gallery", "Galerie", "Галерея"),
    kicker: l("Hotel u slikama", "The hotel in pictures", "Das Hotel in Bildern", "Отель в фотографиях"),
    intro: l(
      "Recepcija, lobi, restoran, sobe i apartmani, bazeni i teretana hotela Bali Colosseum.",
      "The reception, lobby, restaurant, rooms and suites, pools and gym of Bali Colosseum Hotel.",
      "Rezeption, Lobby, Restaurant, Zimmer und Suiten, Pools und Fitnessraum des Bali Colosseum Hotel.",
      "Ресепшен, лобби, ресторан, номера и люксы, бассейны и тренажёрный зал отеля Bali Colosseum.",
    ),
    metaDescription: l(
      "Fotografije hotela Bali Colosseum u Zemunu: recepcija, lobi, restoran, sobe, apartmani, bazeni, sauna i teretana.",
      "Photos of Bali Colosseum Hotel in Zemun: reception, lobby, restaurant, rooms, suites, pools, sauna and gym.",
      "Fotos des Bali Colosseum Hotel in Zemun: Rezeption, Lobby, Restaurant, Zimmer, Suiten, Pools, Sauna und Fitnessraum.",
      "Фотографии отеля Bali Colosseum в Земуне: ресепшен, лобби, ресторан, номера, люксы, бассейны, сауна и тренажёрный зал.",
    ),
  },
  contact: {
    title: l("Kontakt", "Contact", "Kontakt", "Контакты"),
    kicker: l("Stojimo Vam na raspolaganju", "At your service", "Wir sind für Sie da", "Мы к Вашим услугам"),
    intro: l(
      "Recepcija je na raspolaganju dvadeset četiri sata dnevno. Pozovite nas, pišite nam ili pošaljite upit putem obrasca, a mi ćemo Vam odgovoriti u najkraćem mogućem roku.",
      "Our reception is available twenty-four hours a day. Call us, write to us or send an enquiry using the form, and we will reply as soon as possible.",
      "Unsere Rezeption ist rund um die Uhr für Sie erreichbar. Rufen Sie uns an, schreiben Sie uns oder senden Sie eine Anfrage über das Formular, und wir antworten Ihnen schnellstmöglich.",
      "Ресепшен работает круглосуточно. Позвоните нам, напишите или отправьте запрос через форму, и мы ответим Вам в кратчайшие сроки.",
    ),
    formTitle: l("Pošaljite upit", "Send an enquiry", "Anfrage senden", "Отправить запрос"),
    name: l("Ime i prezime", "Full name", "Vor- und Nachname", "Имя и фамилия"),
    phone: l("Telefon", "Telephone", "Telefon", "Телефон"),
    email: l("E-pošta", "E-mail", "E-Mail", "Эл. почта"),
    topic: l("Tema upita", "Subject", "Betreff", "Тема запроса"),
    topics: {
      stay: l("Smeštaj", "Accommodation", "Übernachtung", "Проживание"),
      spa: l("Wellness & Spa", "Wellness & Spa", "Wellness & Spa", "Велнес и спа"),
      event: l("Događaj", "Event", "Veranstaltung", "Мероприятие"),
      other: l("Ostalo", "Other", "Sonstiges", "Другое"),
    },
    message: l("Poruka", "Message", "Nachricht", "Сообщение"),
    send: l("Pošaljite upit na WhatsApp", "Send enquiry via WhatsApp", "Anfrage per WhatsApp senden", "Отправить запрос в WhatsApp"),
    sendEmail: l("ili e-poštom", "or by e-mail", "oder per E-Mail", "или по эл. почте"),
    enquiryHeading: l("Upit sa sajta hotela Bali Colosseum", "Enquiry from the Bali Colosseum Hotel website", "Anfrage über die Website des Bali Colosseum Hotel", "Запрос с сайта отеля Bali Colosseum"),
    formNote: l(
      "Upit se otvara u aplikaciji WhatsApp sa već popunjenom porukom, a odgovor stiže direktno od recepcije.",
      "Your enquiry opens in WhatsApp with the message already filled in, and our reception replies to you directly.",
      "Ihre Anfrage öffnet sich in WhatsApp mit bereits ausgefüllter Nachricht, und unsere Rezeption antwortet Ihnen direkt.",
      "Запрос откроется в WhatsApp с уже заполненным сообщением, и ресепшен ответит Вам напрямую.",
    ),
    gettingHere: l("Kako do nas", "Getting here", "Anreise", "Как добраться"),
    gettingHereText: l(
      "Hotel se nalazi na Ugrinovačkom putu, u naselju Altina u Zemunu. Od aerodroma Nikola Tesla i kompleksa EXPO 2027 udaljen je oko petnaest minuta vožnje, a od centra Beograda dvadesetak minuta. Transfer sa aerodroma organizujemo uz doplatu, dovoljno je da nas obavestite o vremenu dolaska.",
      "The hotel is located on Ugrinovački put in Altina, Zemun. It is about fifteen minutes by car from Nikola Tesla Airport and the EXPO 2027 site, and about twenty minutes from central Belgrade. We are happy to arrange an airport transfer for a surcharge; simply let us know your arrival time.",
      "Das Hotel liegt an der Ugrinovački put in Altina, Zemun, rund fünfzehn Autominuten vom Flughafen Nikola Tesla und dem Gelände der EXPO 2027 sowie etwa zwanzig Minuten vom Zentrum Belgrads entfernt. Einen Flughafentransfer organisieren wir gern gegen Aufpreis; teilen Sie uns einfach Ihre Ankunftszeit mit.",
      "Отель расположен на улице Угриновачки пут в районе Алтина, Земун, примерно в пятнадцати минутах езды от аэропорта имени Николы Теслы и территории EXPO 2027 и в двадцати минутах от центра Белграда. Трансфер из аэропорта организуем за дополнительную плату, достаточно сообщить нам время прибытия.",
    ),
    metaDescription: l(
      "Kontakt hotela Bali Colosseum: Ugrinovački put 22. deo br. 31, Zemun (Altina), Beograd. Recepcija 24/7: +381 11 4088 510.",
      "Contact Bali Colosseum Hotel: Ugrinovački put 22. deo No. 31, Zemun (Altina), Belgrade. Reception 24/7: +381 11 4088 510.",
      "Kontakt Bali Colosseum Hotel: Ugrinovački put 22. deo Nr. 31, Zemun (Altina), Belgrad. Rezeption 24/7: +381 11 4088 510.",
      "Контакты отеля Bali Colosseum: Ugrinovački put 22. deo, 31, Земун (Алтина), Белград. Ресепшен 24/7: +381 11 4088 510.",
    ),
  },
};

/** "2 osobe" / "2 guests" / "2 Personen" / "2 гостя" (counts 1–4). */
export function persons(n: number, lang: keyof typeof ui.from): string {
  const forms = {
    sr: n === 1 ? "osoba" : "osobe",
    en: n === 1 ? "guest" : "guests",
    de: n === 1 ? "Person" : "Personen",
    ru: n === 1 ? "гость" : "гостя",
  };
  return `${n} ${forms[lang]}`;
}
