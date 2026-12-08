const fs = require('fs');
const path = require('path');

for (const dir of ['assets/hero-products', 'assets/images', 'assets/pipes', 'assets/bars']) {
  if (fs.existsSync(dir)) {
    console.log('=== ' + dir + ' ===');
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const e of entries) {
      console.log(' ', e.name, e.isDirectory() ? '[DIR]' : fs.statSync(path.join(dir, e.name)).size);
    }
  }
}
if (fs.existsSync('assets/images/products')) {
  console.log('=== assets/images/products ===');
  fs.readdirSync('assets/images/products').forEach(n => {
    console.log(' ', n, fs.statSync(path.join('assets/images/products', n)).size);
  });
}

const cat = fs.readFileSync('catalog-data.js', 'utf8');
cat.split('\n').forEach((l, i) => {
  if (/pipes-tubes|rods-bars|bars-rods|heroImage/i.test(l)) {
    console.log('catalog-data:' + (i + 1) + ': ' + l.trim());
  }
});

const pm = fs.readFileSync('product-materials.js', 'utf8');
pm.split('\n').forEach((l, i) => {
  if (/heroImage|pipes-tubes|rods-bars|bars-rods/i.test(l)) {
    console.log('product-materials:' + (i + 1) + ': ' + l.trim());
  }
});

const idx = fs.readFileSync('index.html', 'utf8');
idx.split('\n').forEach((l, i) => {
  if (/pipes-tubes|bars-rods|rods-bars/i.test(l)) {
    console.log('index:' + (i + 1) + ': ' + l.trim());
  }
});
