const fs = require('fs');
const files = [
  'index.html', 'about.html', 'materials.html', 'contact.html',
  'certificate.html', 'get-quote.html', 'product-materials.html',
  'catalog-data.js', 'materials-data.js', 'product-materials.js', 'main.js'
];
const needles = [
  'pipes-tubes.webp', 'pipes-tubes.png', 'pipe.png', 'pipe.webp',
  'bars-rods.webp', 'bars-rods.png', 'rods-bars-hero.jpg', 'bars.png', 'bars.webp'
];
for (const f of files) {
  const lines = fs.readFileSync(f, 'utf8').split('\n');
  lines.forEach((l, i) => {
    for (const n of needles) {
      if (l.includes(n)) {
        console.log(`${f}:${i + 1} [${n}] -> ${l.trim().slice(0, 160)}`);
      }
    }
  });
}
