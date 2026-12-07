// =====================================================================
//  WSZYSTKIE DANE SALONU W JEDNYM MIEJSCU
//  Zmieniasz coś tutaj → zmienia się na całej stronie.
//  Tekst zaczynający się od "[DO UZUPEŁNIENIA" jest na stronie wyróżniony.
// =====================================================================

export const site = {
  // Wersja demo: dodaje noindex i dopisek „Projekt koncepcyjny – marka fikcyjna”.
  demo: true,

  name: 'Hairly',
  type: 'Salon fryzjerski damsko-męski',
  city: 'Miasto',
  title: 'Hairly – fryzjer damski i męski, koloryzacja | Miasto',
  description:
    'Hairly – kameralny salon fryzjerski damsko-męski w kamienicy. Strzyżenie, koloryzacja, pielęgnacja i upięcia okazjonalne. Projekt koncepcyjny – marka fikcyjna.',

  phone: '000 000 000',
  phoneHref: '+48000000000',
  email: 'kontakt@przyklad.pl',
  address: {
    street: 'ul. Kopernika 53',
    postalCode: '00-000',
    city: 'Miasto',
    country: 'PL',
  },

  // Godziny otwarcia. "days" w formacie schema.org (dla Google).
  hours: [
    { label: 'Poniedziałek – piątek', short: 'pon.–pt.', open: '09:00', close: '19:00', days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] },
    { label: 'Sobota', short: 'sob.', open: '09:00', close: '15:00', days: ['Saturday'] },
    { label: 'Niedziela', short: 'niedz.', open: null, close: null, days: ['Sunday'] },
  ],

  // Formularz: wklej klucz z https://web3forms.com. Pusty klucz = tryb demo.
  web3formsKey: '',

  // Profil Google (link „Zobacz opinie w Google”).
  googleProfileUrl: '[DO UZUPEŁNIENIA: link do profilu w Google]',

  // Podpis w stopce
  credit: {
    author: '[DO UZUPEŁNIENIA: imię / marka]',
    url: '[DO UZUPEŁNIENIA: adres portfolio]',
  },
};

// ---------------------------------------------------------------------
//  USŁUGI I CENNIK (ceny przykładowe, „od … zł”)
// ---------------------------------------------------------------------
export type Service = { name: string; note?: string; time: string; price: number };
export type Category = { id: string; name: string; intro: string; items: Service[] };

export const services: Category[] = [
  {
    id: 'damskie',
    name: 'Damskie',
    intro: 'Każde strzyżenie zaczynamy rozmową i kończymy modelowaniem.',
    items: [
      { name: 'Strzyżenie – włosy krótkie', time: '45 min', price: 90 },
      { name: 'Strzyżenie – włosy średnie i długie', time: '60 min', price: 120 },
      { name: 'Odświeżenie grzywki', time: '15 min', price: 30 },
      { name: 'Mycie i modelowanie', time: '45 min', price: 80 },
    ],
  },
  {
    id: 'meskie',
    name: 'Męskie',
    intro: 'Cięcie dopasowane do kształtu głowy i tego, ile czasu masz rano.',
    items: [
      { name: 'Strzyżenie męskie', time: '40 min', price: 70 },
      { name: 'Strzyżenie maszynką', time: '25 min', price: 50 },
      { name: 'Strzyżenie + broda', time: '60 min', price: 110 },
      { name: 'Trymowanie brody', time: '30 min', price: 50 },
      { name: 'Strzyżenie dziecięce', note: 'do 12 lat', time: '30 min', price: 50 },
    ],
  },
  {
    id: 'koloryzacja',
    name: 'Koloryzacja',
    intro: 'Kolor, który ładnie odrasta. Cena zależy od długości i gęstości włosów.',
    items: [
      { name: 'Koloryzacja odrostu', time: '1,5 h', price: 180 },
      { name: 'Koloryzacja całościowa', time: '2 h', price: 250 },
      { name: 'Balayage / refleksy', time: '3–4 h', price: 450 },
      { name: 'Tonowanie i nabłyszczanie', time: '45 min', price: 120 },
      { name: 'Odsiwianie męskie', time: '30 min', price: 80 },
    ],
  },
  {
    id: 'pielegnacja',
    name: 'Pielęgnacja',
    intro: 'Zabiegi dobrane do stanu włosów po krótkiej diagnozie.',
    items: [
      { name: 'Rytuał regenerujący', time: '45 min', price: 120 },
      { name: 'Peeling i masaż skóry głowy', time: '30 min', price: 70 },
      { name: 'Keratynowe wygładzanie', time: '2,5–3 h', price: 500 },
    ],
  },
  {
    id: 'upiecia',
    name: 'Upięcia okazjonalne',
    intro: 'Na wesele, studniówkę czy sesję. Fryzurę ślubną warto przetestować wcześniej.',
    items: [
      { name: 'Fale lub loki', time: '45 min', price: 120 },
      { name: 'Upięcie wieczorowe', time: '1 h', price: 180 },
      { name: 'Fryzura ślubna z próbą', note: 'dwie wizyty', time: '2 × 1,5 h', price: 450 },
    ],
  },
];

// ---------------------------------------------------------------------
//  ZDJĘCIA
//  Wgraj pliki do public/zdjecia/ jako  NAZWA-800.webp  i  NAZWA-1600.webp
//  (szerokość 800 i 1600 px). Strona sama podmieni zaślepkę na zdjęcie.
//  Pełna lista z promptami: ZDJECIA.md
// ---------------------------------------------------------------------
export type Photo = { file: string; ratio: [number, number]; alt: string; hint: string };

export const photos = {
  hero: { file: 'hero', ratio: [4, 5], alt: 'Stylistka układa fale klientce w jasnym wnętrzu salonu Hairly', hint: 'Stylistka układa fale klientce, ciepłe światło z okna' },
  wnetrze: { file: 'wnetrze', ratio: [3, 2], alt: 'Wnętrze salonu: lustro w drewnianej ramie, fotel i wysokie okno kamienicy', hint: 'Wnętrze salonu w kamienicy, fotel, lustro, wysokie okno' },
} satisfies Record<string, Photo>;

// ---------------------------------------------------------------------
//  METAMORFOZY (przed / po)
// ---------------------------------------------------------------------
export const makeovers: { title: string; service: string; before: Photo; after: Photo }[] = [
  {
    title: 'Balayage na długich włosach',
    service: 'Balayage, tonowanie, strzyżenie',
    before: { file: 'metamorfoza-1-przed', ratio: [4, 5], alt: 'Przed: długie, jednolicie ciemne włosy bez połysku', hint: 'Długie, matowe, jednolicie ciemne włosy' },
    after: { file: 'metamorfoza-1-po', ratio: [4, 5], alt: 'Po: długie włosy z miękkim, karmelowym balayage', hint: 'Te same włosy z karmelowym balayage' },
  },
  {
    title: 'Klasyczne cięcie i broda',
    service: 'Strzyżenie + broda',
    before: { file: 'metamorfoza-2-przed', ratio: [4, 5], alt: 'Przed: zarośnięte męskie włosy i nierówna broda', hint: 'Zarośnięte włosy, nierówna broda' },
    after: { file: 'metamorfoza-2-po', ratio: [4, 5], alt: 'Po: krótkie, cieniowane boki i wyrównana broda', hint: 'Krótkie, cieniowane boki, wyrównana broda' },
  },
  {
    title: 'Bob po regeneracji',
    service: 'Strzyżenie, rytuał regenerujący',
    before: { file: 'metamorfoza-3-przed', ratio: [4, 5], alt: 'Przed: przesuszone włosy z rozdwojonymi końcówkami', hint: 'Przesuszone włosy, zniszczone końce' },
    after: { file: 'metamorfoza-3-po', ratio: [4, 5], alt: 'Po: lśniący bob do ramion', hint: 'Lśniący, gładki bob do ramion' },
  },
];

// ---------------------------------------------------------------------
//  ZESPÓŁ (osoby fikcyjne)
// ---------------------------------------------------------------------
export const team: { name: string; role: string; bio: string; photo: Photo }[] = [
  {
    name: 'Marta',
    role: 'Koloryzacja',
    bio: 'Robi rozjaśnienia, które dobrze wyglądają także po dwóch miesiącach od wizyty.',
    photo: { file: 'zespol-marta', ratio: [4, 5], alt: 'Marta, stylistka koloru w salonie Hairly', hint: 'Portret stylistki koloru, ok. 35 lat' },
  },
  {
    name: 'Kuba',
    role: 'Barber, strzyżenia męskie',
    bio: 'Dobiera cięcie do kształtu głowy i pokazuje, jak je ułożyć w dwie minuty.',
    photo: { file: 'zespol-kuba', ratio: [4, 5], alt: 'Kuba, barber w salonie Hairly', hint: 'Portret barbera, ok. 30 lat' },
  },
  {
    name: 'Ola',
    role: 'Upięcia i fryzury ślubne',
    bio: 'Upina tak, żeby fryzura przetrwała cały wieczór i nigdzie nie ciągnęła.',
    photo: { file: 'zespol-ola', ratio: [4, 5], alt: 'Ola, stylistka upięć w salonie Hairly', hint: 'Portret stylistki upięć, ok. 28 lat' },
  },
];

// ---------------------------------------------------------------------
//  JAK WYGLĄDA WIZYTA
// ---------------------------------------------------------------------
export const steps = [
  { title: 'Konsultacja', text: 'Siadamy przy lustrze i rozmawiamy: co lubisz, co Ci przeszkadza, ile czasu dajesz włosom rano.' },
  { title: 'Zabieg', text: 'Mówimy, co robimy i dlaczego. Jeśli coś się zmienia w trakcie, najpierw pytamy.' },
  { title: 'Stylizacja', text: 'Układamy włosy i pokazujemy, jak powtórzyć to samo w domu, bez profesjonalnego sprzętu.' },
  { title: 'Porada pielęgnacyjna', text: 'Wychodzisz z prostym planem: czym myć, co nakładać i kiedy wrócić na odświeżenie.' },
];

// ---------------------------------------------------------------------
//  FAQ
// ---------------------------------------------------------------------
export const faq = [
  {
    q: 'Jak zarezerwować lub odwołać wizytę?',
    a: 'Zadzwoń albo wypełnij formularz na dole strony – oddzwonimy, żeby potwierdzić termin. Jeśli nie możesz przyjść, daj znać najpóźniej 24 godziny wcześniej. Zwolniony termin oddamy osobie z listy oczekujących.',
  },
  {
    q: 'Czy mogę zapłacić kartą?',
    a: 'Tak. Przyjmujemy karty, BLIK i gotówkę.',
  },
  {
    q: 'Ile trwa koloryzacja?',
    a: 'Odrost to około 1,5 godziny, koloryzacja całościowa około 2 godzin, a balayage od 3 do 4 godzin. Dokładny czas podamy po krótkiej konsultacji, bo zależy od długości i gęstości włosów.',
  },
  {
    q: 'Czy trzeba przyjść z umytymi włosami?',
    a: 'Nie, mycie jest w cenie każdej usługi. Przed koloryzacją lepiej umyć włosy dzień wcześniej, a nie w dniu wizyty – skóra głowy jest wtedy mniej wrażliwa.',
  },
  {
    q: 'Czy macie bony podarunkowe?',
    a: 'Tak, na dowolną kwotę lub konkretną usługę. Bon jest ważny 6 miesięcy. Można go kupić w salonie albo zamówić telefonicznie.',
  },
  {
    q: 'Czy przyjmujecie bez zapisów?',
    a: 'Jeśli mamy wolne miejsce – tak. Najpewniej jest jednak zadzwonić chwilę wcześniej i zapytać o najbliższy termin.',
  },
];
