# Traumland Regensburg

Website des Petit Bateau Fachgeschäfts Traumland in der Regensburger Altstadt. Gebaut mit [Astro](https://astro.build), gehostet auf Vercel.

## Pflege

- **Stammdaten** (Adresse, Telefon, Öffnungszeiten, WhatsApp): `src/data/shop.ts`. Öffnungszeiten bei `hours` eintragen, dann erscheinen sie automatisch auf der Seite, im Footer, in der Live-Anzeige „Heute geöffnet“ und im Google-Markup.
- **Petit Bateau FAQ**: `src/data/faq.ts`
- **Ratgeber-Beiträge**: je eine Markdown-Datei in `src/content/ratgeber/`. Pflichtfelder siehe `src/content.config.ts`.
- **Bilder**: `public/images/`

## Entwicklung

```
npm install
npm run dev
```
