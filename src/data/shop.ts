// Zentrale Stammdaten. Änderungen hier wirken auf der ganzen Seite,
// im Schema.org-Markup und in der llms.txt-Logik.

export const shop = {
  name: 'Traumland Kinderwäsche und Bekleidung von Petit Bateau',
  shortName: 'Traumland Regensburg',
  owner: 'Petra Krenn',
  street: 'Fröhliche-Türken-Straße 3',
  zip: '93047',
  city: 'Regensburg',
  district: 'Altstadt',
  phone: '0941 51049',
  phoneIntl: '+4994151049',
  // WhatsApp-Nummer wird nur im Link verwendet, nie als Text angezeigt
  whatsapp: '4917624892835',
  email: 'willkommen@traumland-regensburg.de', // TODO: bestätigen
  geo: { lat: 49.0163487, lng: 12.0982355 },
  mapsUrl:
    'https://www.google.com/maps/place/Traumland+Kinderw%C3%A4sche+und+Bekleidung+von+Petit+Bateau/@49.0163487,12.0982355,17z/data=!4m6!3m5!1s0x479fc1a71afe8067:0xc266e9d537331d66!8m2!3d49.0163487!4d12.0982355!16s%2Fg%2F1tdp40_6',
  reviewsUrl:
    'https://www.google.com/maps?cid=14008140792945909094',
  instagram: 'https://www.instagram.com/traumland_regensburg/',
  facebook: 'https://www.facebook.com/TraumlandRegensburg',
  rating: { value: 5.0, count: 7 },
  years: 35,
  // Öffnungszeiten. Format: [Tag 0=So..6=Sa] -> [["10:00","13:00"],["14:00","18:00"]]
  // [] = geschlossen. Fehlt ein Tag ganz, steht dort "Zeiten bitte telefonisch erfragen".
  // Stand 10.12.2026 laut Petra: Mo, Di, Mi, Fr mit Mittagspause 13–14 Uhr, Do durchgehend.
  // Samstag 10–16 Uhr wie im Google-Profil (bestätigt 11.12.2026).
  hours: {
    0: [],
    1: [['10:00', '13:00'], ['14:00', '18:00']],
    2: [['10:00', '13:00'], ['14:00', '18:00']],
    3: [['10:00', '13:00'], ['14:00', '18:00']],
    4: [['10:00', '18:00']],
    5: [['10:00', '13:00'], ['14:00', '18:00']],
    6: [['10:00', '16:00']],
  } as null | Record<number, [string, string][]>,
  // Hinweis unter den Öffnungszeiten, z. B. Sonderzeiten. Leer lassen, wenn es keinen gibt.
  hoursNote: new Date() <= new Date('2026-12-20') ? 'An den Weihnachtssamstagen haben wir von 10 bis 18 Uhr für Sie geöffnet.' : '',
};

export const waLink = (text: string) =>
  `https://wa.me/${shop.whatsapp}?text=${encodeURIComponent(text)}`;

export const reviews = [
  {
    text: 'Egal wann man zu Ihnen kommt, sie sind so herzlich und immer bemüht, dass man etwas Tolles findet.',
    author: 'Carina B.',
  },
  {
    text: 'Herzlichen Dank für den schönen Einkauf und den wundervollen Service inkl. Espresso.',
    author: 'Elisabeth',
  },
  {
    text: 'Schönster Kinderladen weit und breit. Tolles Sortiment, super kompetente und hilfsbereite Verkäuferinnen.',
    author: 'N. T.',
  },
];

export const dayNames = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];

// Marken: logo = Pfad unter /public, z. B. '/images/marken/mamelo.svg'. Ohne Logo wird der Name gezeigt.
export const brands: { name: string; logo?: string; main?: boolean; text?: string; href?: string }[] = [
  { name: 'Petit Bateau', logo: '/images/marken/petit-bateau.svg', main: true, text: 'Französische Kinderwäsche seit 1893', href: '/petit-bateau' },
  { name: 'Lille Toni', href: '/marken/lille-toni', logo: '/images/marken/lille-toni.svg', text: 'Merino zum Mitwachsen' },
  { name: 'mamelo', href: '/marken/mamelo', logo: '/images/marken/mamelo.svg', text: 'Merino-Babyware zum Mitwachsen' },
  { name: 'Papa Lobster', href: '/marken/papa-lobster', logo: '/images/marken/papa-lobster.svg', text: 'Kaschmir für Babys und Kinder' },
  { name: 'leevje', href: '/marken/leevje', logo: '/images/marken/leevje.svg', text: 'Zeitlose Kindermode aus Bio-Baumwolle' },
  { name: 'Halfen', href: '/marken/halfen', logo: '/images/marken/halfen.svg', text: 'Walkanzüge und Walkjacken aus Deutschland' },
  { name: 'aden + anais', href: '/marken/aden-anais', logo: '/images/marken/aden-anais.svg', text: 'Mulltücher' },
];

// Aktuelles im Laden. Einträge verschwinden nach "bis" automatisch von der Seite.
export const news: { cap: string; title: string; text: string; bis: string }[] = [
  {
    cap: 'Aktion',
    title: '20 % auf Winterjacken und Schneeanzüge',
    text: 'Solange der Vorrat reicht. Fragen Sie gern vorab nach Ihrer Größe.',
    bis: '2027-02-28',
  },
  {
    cap: 'Weihnachtssamstage',
    title: 'Samstags bis 18 Uhr geöffnet',
    text: 'An den Samstagen vor Weihnachten sind wir von 10 bis 18 Uhr für Sie da. Bei einem Einkauf übernehmen wir Ihr Parkticket für zwei Stunden.',
    bis: '2026-12-20',
  },
  {
    cap: 'Am Samstag vor Weihnachten',
    title: 'Bratapfelglühwein und Gugelhupf',
    text: 'Vor dem Laden warten eine riesige Schokolade, Lollis und ein Lebkuchen-Aufsteller für Ihr Weihnachtsfoto mit den Kindern.',
    bis: '2026-12-20',
  },
  {
    cap: 'Neu eingetroffen',
    title: 'Weihnachts-Outfits von Lille Toni',
    text: 'Zum Beispiel die Merino-Mitwachshose für 0 bis 1 Jahr, unter anderem in Moos und Burgund.',
    bis: '2027-01-31',
  },
  {
    cap: 'Im Frühjahr',
    title: 'Kindertracht zur Dult',
    text: 'Unsere Tracht für Kinder kommt rechtzeitig zur Maidult in den Laden.',
    bis: '2027-05-31',
  },
];
