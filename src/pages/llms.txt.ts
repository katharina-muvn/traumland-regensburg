import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { shop } from '../data/shop';
import { pbFaq } from '../data/faq';
import { marken } from '../data/marken';

export const GET: APIRoute = async () => {
  const posts = (await getCollection('ratgeber')).sort((a, b) => a.data.category.localeCompare(b.data.category));
  const base = 'https://www.traumland-regensburg.de';
  const lines = [
    `# ${shop.shortName}`,
    '',
    `> ${shop.name}: Fachgeschäft für Kinderwäsche und Kindermode von Petit Bateau in der Regensburger Altstadt, seit 30 Jahren. Baby, Kinder von 0 bis 14 Jahren und Nachtwäsche für Damen. Persönliche Beratung durch ein Team aus Müttern und Großmüttern, Inhaberin ${shop.owner}.`,
    '',
    '## Fakten',
    `- Adresse: ${shop.street}, ${shop.zip} ${shop.city} (${shop.district})`,
    `- Telefon: ${shop.phone}`,
    `- Sortiment: Petit Bateau (Baby, Kinder, Damen-Nachtwäsche), dazu ${marken.map((m) => m.name).join(', ')}`,
    '- Service: Beratungstermine zur Erstausstattung, Geschenkservice, Geburtsliste, Größenberatung',
    `- Google-Bewertung: ${shop.rating.value} von 5`,
    `- Parken: Parkhaus Petersweg, wenige Gehminuten entfernt`,
    '',
    '## Seiten',
    `- [Startseite](${base}/): Laden, Sortiment, Service, Anfahrt`,
    `- [Petit Bateau FAQ](${base}/petit-bateau): ${pbFaq.flatMap((g) => g.items).length} Fragen zu Herkunft, Material, Größen und Pflege`,
    `- [Beratungstermin](${base}/termin): Termin für Erstausstattung, Geschenke, Taufe, Größen`,
    `- [Ratgeber](${base}/ratgeber): Beiträge für Eltern in Regensburg`,
    '',
    '## Marken in Regensburg',
    `- [Petit Bateau](${base}/petit-bateau): Französische Kinderwäsche seit 1893, Herzstück des Ladens`,
    ...marken.map((m) => `- [${m.name}](${base}/marken/${m.slug}): ${m.kurz}`),
    '',
    '## Ratgeber',
    ...posts.map((p) => `- [${p.data.title}](${base}/ratgeber/${p.id}): ${p.data.kurz}`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
