// Ersetzt ![..](/grafik/x.svg) in Ratgeber-Texten durch die eingebettete SVG, damit Schriften und Farben der Seite greifen.
import fs from 'node:fs';
import path from 'node:path';
export default function rehypeInlineGrafik() {
  return (tree) => {
    const walk = (node) => {
      if (!node.children) return;
      node.children = node.children.map((child) => {
        const img = child.type === 'element' && child.tagName === 'p' && child.children?.length === 1 && child.children[0].tagName === 'img' ? child.children[0] : null;
        const src = img?.properties?.src;
        if (src && String(src).startsWith('/grafik/')) {
          const file = path.join(process.cwd(), 'public', String(src));
          if (fs.existsSync(file)) {
            const svg = fs.readFileSync(file, 'utf8');
            return { type: 'raw', value: `<figure class="grafik">${svg}</figure>` };
          }
        }
        walk(child);
        return child;
      });
    };
    walk(tree);
  };
}
