const fs = require('fs');
const files = ['index.html', 'product-materials.js', 'catalog-data.js', 'materials-data.js', 'style.css'];
for (const f of files) {
  const c = fs.readFileSync(f, 'utf8');
  const lines = c.split('\n');
  console.log('=== ' + f + ' ===');
  lines.forEach((l, i) => {
    if (/pipes-tubes|bars-rods|rods-bars|ss[-_ ]?pipe|blue/i.test(l) && /\.(webp|jpg|jpeg|png)|image|heroImage|src/i.test(l)) {
      console.log((i + 1) + ': ' + l.trim().slice(0, 180));
    }
  });
}
