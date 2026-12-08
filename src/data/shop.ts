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
  years: 30,
  // Öffnungszeiten: null = noch nicht bestätigt. Format: [Tag 0=So..6=Sa] -> [["10:00","13:00"],["14:00","18:00"]]
  hours: null as null | Record<number, [string, string][]>,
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
export const brands: { name: string; logo?: string; main?: boolean }[] = [
  { name: 'Petit Bateau', main: true },
  { name: '[Marke 2]' },
  { name: '[Marke 3]' },
  { name: '[Marke 4]' },
  { name: '[Marke 5]' },
  { name: '[Marke 6]' },
  { name: '[Marke 7]' },
];
