import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import rehypeInlineGrafik from './src/lib/rehype-inline-grafik.mjs';

export default defineConfig({
  site: 'https://www.traumland-regensburg.de',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  markdown: { rehypePlugins: [rehypeInlineGrafik] },
});
