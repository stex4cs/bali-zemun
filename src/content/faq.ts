import { l, type L10n } from "@/lib/i18n";
import { site } from "@/lib/site";
import { fromPrice, rooms } from "./rooms";

/*
 * Frequently asked questions. Shown on the home and contact pages and published as
 * FAQPage structured data and in /llms.txt, so search engines and AI assistants can
 * quote precise answers. Keep every answer factual and confirmed by the hotel.
 */

const minPrice = Math.min(...rooms.map(fromPrice).filter((p): p is number => p !== null));
const maxPrice = Math.max(...rooms.flatMap((r) => r.prices.map((p) => p.breakfast)));
const [m1, m2] = site.mobiles.map((m) => m.display);

export const faqTitle = l("Česta pitanja", "Frequently asked questions", "Häufige Fragen", "Частые вопросы");

export const faq: { q: L10n; a: L10n }[] = [
  {
    q: l(
      "Gde se nalazi hotel Bali Colosseum?",
      "Where is Bali Colosseum Hotel located?",
      "Wo befindet sich das Bali Colosseum Hotel?",
      "Где находится отель Bali Colosseum?",
    ),
    a: l(
      `Hotel se nalazi u Beogradu, u Zemunu, u naselju Altina, na adresi ${site.address.street}, ${site.address.postalCode} Beograd.`,
      `The hotel is in Belgrade, Serbia, in the Altina neighbourhood of Zemun, at ${site.address.street}, ${site.address.postalCode} Belgrade.`,
      `Das Hotel liegt in Belgrad (Serbien), im Viertel Altina in Zemun: ${site.address.street}, ${site.address.postalCode} Belgrad.`,
      `Отель находится в Белграде (Сербия), в районе Алтина в Земуне, по адресу: ${site.address.street}, ${site.address.postalCode} Белград.`,
    ),
  },
  {
    q: l(
      "Koliko je hotel udaljen od aerodroma i EXPO 2027?",
      "How far is the hotel from the airport and EXPO 2027?",
      "Wie weit ist das Hotel vom Flughafen und der EXPO 2027 entfernt?",
      "Как далеко отель от аэропорта и EXPO 2027?",
    ),
    a: l(
      "Do aerodroma Nikola Tesla i do prostora EXPO 2027 u Surčinu stiže se automobilom za oko 15 minuta. Centar Zemuna udaljen je oko 12 minuta, a centar Beograda (Knez Mihailova i Kalemegdan) oko 20 minuta vožnje.",
      "Belgrade Nikola Tesla Airport and the EXPO 2027 site in Surčin are both about 15 minutes away by car. Zemun's old town is about 12 minutes away and central Belgrade (Knez Mihailova Street and Kalemegdan) about 20 minutes.",
      "Der Flughafen Belgrad Nikola Tesla und das EXPO-2027-Gelände in Surčin sind mit dem Auto jeweils etwa 15 Minuten entfernt. Die Altstadt von Zemun erreichen Sie in etwa 12 Minuten, das Zentrum von Belgrad (Knez-Mihailova-Straße, Kalemegdan) in etwa 20 Minuten.",
      "До белградского аэропорта имени Николы Теслы и территории EXPO 2027 в Сурчине — около 15 минут на автомобиле. До старого Земуна — около 12 минут, до центра Белграда (улица Князя Михаила, Калемегдан) — около 20 минут.",
    ),
  },
  {
    q: l(
      "Šta obuhvata wellness i spa centar?",
      "What does the wellness and spa centre offer?",
      "Was bietet der Wellness- und Spa-Bereich?",
      "Что входит в велнес- и спа-центр?",
    ),
    a: l(
      "Hotel ima tri unutrašnja bazena, 26 sauna i tri privatna đakuzija, salon za masaže i tretmane, kao i teretanu sa pravim bokserskim ringom.",
      "The hotel has three indoor pools, 26 saunas and three private jacuzzis, a massage and treatment salon, and a gym with a full-size boxing ring.",
      "Das Hotel verfügt über drei Innenpools, 26 Saunen und drei private Whirlpools, einen Salon für Massagen und Behandlungen sowie einen Fitnessraum mit echtem Boxring.",
      "В отеле три крытых бассейна, 26 саун и три приватных джакузи, салон массажа и процедур, а также тренажёрный зал с настоящим боксёрским рингом.",
    ),
  },
  {
    q: l(
      "Koje masaže i tretmane nudite?",
      "Which massages and treatments do you offer?",
      "Welche Massagen und Behandlungen bieten Sie an?",
      "Какие массажи и процедуры вы предлагаете?",
    ),
    a: l(
      "U salonu za masaže i tretmane nudimo relaks masažu, masažu za dvoje, masažu leđa i vrata, limfnu drenažu, presoterapiju, maderoterapiju, tretmane tela i lica, tretman lica zlatnom maskom i lasersku epilaciju. Termin se zakazuje unapred, na recepciji ili porukom na WhatsApp.",
      "Our massage and treatment salon offers relaxing massage, couples massage, back and neck massage, lymphatic drainage, pressotherapy, maderotherapy, body treatments and facials, a gold-leaf facial and laser hair removal. Appointments are booked in advance at reception or by WhatsApp message.",
      "In unserem Salon für Massagen und Behandlungen bieten wir Entspannungsmassage, Paarmassage, Rücken- und Nackenmassage, Lymphdrainage, Pressotherapie, Maderotherapie, Körper- und Gesichtsbehandlungen, eine Gesichtsbehandlung mit Blattgold sowie Laser-Haarentfernung. Termine vereinbaren Sie vorab an der Rezeption oder per WhatsApp.",
      "В салоне массажа и процедур мы предлагаем расслабляющий массаж, массаж для двоих, массаж спины и шеи, лимфодренаж, прессотерапию, мадеротерапию, уход за телом и лицом, уход за лицом с золотой маской и лазерную эпиляцию. Запись — заранее на ресепшене или сообщением в WhatsApp.",
    ),
  },
  {
    q: l(
      "Da li wellness mogu da koriste i gosti koji ne borave u hotelu?",
      "Can non-resident guests use the spa?",
      "Können auch externe Gäste den Spa nutzen?",
      "Могут ли спа посещать гости, не проживающие в отеле?",
    ),
    a: l(
      "Da. Wellness centar dostupan je i spoljnim gostima kroz dnevni spa: bazeni, sauna i đakuzi, kućni ogrtač i peškiri, uz mogućnost masaže. Termin se rezerviše porukom na WhatsApp ili telefonom.",
      "Yes. The wellness centre is open to outside guests with a spa day pass: pools, sauna and jacuzzi, bathrobe and towels, with a massage on request. Sessions are booked by WhatsApp message or phone.",
      "Ja. Mit der Spa-Tageskarte steht der Wellnessbereich auch externen Gästen offen: Pools, Sauna und Whirlpool, Bademantel und Handtücher, auf Wunsch mit Massage. Termine reservieren Sie per WhatsApp oder telefonisch.",
      "Да. Велнес-центр открыт и для внешних гостей по дневному спа-абонементу: бассейны, сауна и джакузи, халат и полотенца, массаж по желанию. Время бронируется сообщением в WhatsApp или по телефону.",
    ),
  },
  {
    q: l(
      "Da li postoje sobe sa privatnim bazenom, saunom ili đakuzijem?",
      "Are there rooms with a private pool, sauna or jacuzzi?",
      "Gibt es Zimmer mit privatem Pool, Sauna oder Whirlpool?",
      "Есть ли номера с собственным бассейном, сауной или джакузи?",
    ),
    a: l(
      "Da. Royal apartmani Caesar Palace i Kleopatra imaju sopstveni bazen u ambijentu pećine i đakuzi, Predsednički apartman ima saunu i đakuzi, Deluxe apartman ima privatnu saunu, a Junior apartman i Apartman sa privatnim ulazom u bazen imaju direktan pristup bazenu.",
      "Yes. The Caesar Palace and Cleopatra Royal Suites have their own grotto pool and jacuzzi, the Presidential Suite has a sauna and jacuzzi, the Deluxe Suite has a private sauna, and the Junior Suite and the Suite with Private Spa Access open directly onto a pool.",
      "Ja. Die Royal-Suiten Caesar Palace und Kleopatra haben einen eigenen Grottenpool und Whirlpool, die Präsidentensuite Sauna und Whirlpool, die Deluxe-Suite eine private Sauna, und die Juniorsuite sowie die Suite mit privatem Spa-Zugang haben direkten Zugang zu einem Pool.",
      "Да. В королевских люксах Caesar Palace и «Клеопатра» — собственный бассейн-грот и джакузи, в Президентском люксе — сауна и джакузи, в люксе Делюкс — собственная сауна, а из Джуниор-сьюта и люкса с отдельным входом в спа есть прямой доступ к бассейну.",
    ),
  },
  {
    q: l(
      "Koliko košta noćenje?",
      "How much does a night cost?",
      "Was kostet eine Übernachtung?",
      "Сколько стоит проживание?",
    ),
    a: l(
      `Cene po noći kreću se od ${minPrice} € za standardnu jednokrevetnu sobu do ${maxPrice} € za Royal apartman za četiri osobe. Standardne sobe mogu se rezervisati sa doručkom ili bez njega. Tačne cene za svaku sobu navedene su na stranici sobe.`,
      `Nightly rates range from €${minPrice} for a standard single room to €${maxPrice} for a Royal Suite for four guests. Standard rooms can be booked with or without breakfast. Exact rates are listed on each room's page.`,
      `Die Preise pro Nacht reichen von ${minPrice} € für ein Standard-Einzelzimmer bis ${maxPrice} € für eine Royal-Suite für vier Personen. Standardzimmer sind mit oder ohne Frühstück buchbar. Die genauen Preise finden Sie auf der Seite des jeweiligen Zimmers.`,
      `Цена за ночь — от ${minPrice} € за стандартный одноместный номер до ${maxPrice} € за королевский люкс на четырёх гостей. Стандартные номера можно забронировать с завтраком или без. Точные цены указаны на странице каждого номера.`,
    ),
  },
  {
    q: l(
      "Kako mogu da rezervišem smeštaj?",
      "How can I book?",
      "Wie kann ich buchen?",
      "Как забронировать номер?",
    ),
    a: l(
      `Najbrže je porukom na WhatsApp, Viber ili Telegram na brojeve ${m1} i ${m2}, ili e-poštom na ${site.email}. Možete koristiti i obrazac za rezervaciju na sajtu — on otvara WhatsApp poruku sa već upisanim datumima i brojem gostiju.`,
      `The quickest way is a message on WhatsApp, Viber or Telegram to ${m1} or ${m2}, or an e-mail to ${site.email}. You can also use the booking form on this website — it opens a WhatsApp message with your dates and number of guests already filled in.`,
      `Am schnellsten per Nachricht über WhatsApp, Viber oder Telegram an ${m1} oder ${m2} oder per E-Mail an ${site.email}. Sie können auch das Buchungsformular auf dieser Website nutzen — es öffnet eine WhatsApp-Nachricht mit bereits eingetragenen Daten und Gästezahl.`,
      `Быстрее всего — написать в WhatsApp, Viber или Telegram на номера ${m1} или ${m2} либо на почту ${site.email}. Можно воспользоваться и формой бронирования на сайте — она откроет сообщение в WhatsApp с уже указанными датами и количеством гостей.`,
    ),
  },
  {
    q: l(
      "Kada je prijava, a kada odjava?",
      "What are the check-in and check-out times?",
      "Wann sind Check-in und Check-out?",
      "Во сколько заезд и выезд?",
    ),
    a: l(
      `Prijava je od ${site.checkIn}, a odjava do ${site.checkOut} časova. Recepcija radi 24 sata.`,
      `Check-in is from ${site.checkIn} and check-out is by ${site.checkOut}. The reception is open 24 hours a day.`,
      `Check-in ab ${site.checkIn} Uhr, Check-out bis ${site.checkOut} Uhr. Die Rezeption ist rund um die Uhr besetzt.`,
      `Заезд с ${site.checkIn}, выезд до ${site.checkOut}. Ресепшен работает круглосуточно.`,
    ),
  },
  {
    q: l(
      "Da li su kućni ljubimci dozvoljeni?",
      "Are pets allowed?",
      "Sind Haustiere erlaubt?",
      "Можно ли с домашними животными?",
    ),
    a: l(
      "Da, kućni ljubimci su dobrodošli u hotelu Bali Colosseum.",
      "Yes, pets are welcome at Bali Colosseum Hotel.",
      "Ja, Haustiere sind im Bali Colosseum Hotel willkommen.",
      "Да, домашние животные в отеле Bali Colosseum приветствуются.",
    ),
  },
  {
    q: l(
      "Da li hotel ima restoran?",
      "Does the hotel have a restaurant?",
      "Hat das Hotel ein Restaurant?",
      "Есть ли в отеле ресторан?",
    ),
    a: l(
      "Da. Restoran hotela služi doručak i jela po porudžbini, a jela se mogu pripremiti i po Vašoj želji. Restoran je i mesto za porodične ručkove, krštenja i jubileje.",
      "Yes. The hotel restaurant serves breakfast and à la carte dishes, and the kitchen will gladly prepare dishes to your wishes. It also hosts family lunches, christenings and anniversaries.",
      "Ja. Das Hotelrestaurant serviert Frühstück und Gerichte à la carte; auf Wunsch bereitet die Küche Speisen ganz nach Ihren Vorstellungen zu. Es ist auch der Rahmen für Familienessen, Taufen und Jubiläen.",
      "Да. В ресторане отеля подают завтраки и блюда à la carte, кухня с удовольствием приготовит блюда по Вашему желанию. Здесь также проходят семейные обеды, крестины и юбилеи.",
    ),
  },
  {
    q: l(
      "Da li je internet besplatan?",
      "Is Wi-Fi free?",
      "Ist das WLAN kostenlos?",
      "Wi-Fi бесплатный?",
    ),
    a: l(
      "Da, bežični internet je besplatan u celom hotelu.",
      "Yes, Wi-Fi is complimentary throughout the hotel.",
      "Ja, WLAN ist im gesamten Hotel kostenfrei.",
      "Да, Wi-Fi бесплатный на всей территории отеля.",
    ),
  },
];
