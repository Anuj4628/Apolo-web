const fs = require('fs');
const files = ['index.html', 'about.html', 'materials.html', 'contact.html', 'certificate.html', 'get-quote.html', 'product-materials.html'];
for (const f of files) {
  const c = fs.readFileSync(f, 'utf8');
  const start = c.indexOf('<!-- Telephone Numbers -->');
  const end = c.indexOf('<!-- Email Address -->', start);
  console.log('=== ' + f + ' === length:', end - start);
  if (f === 'index.html' || f === 'about.html') {
    console.log(c.slice(start, end));
  }
}
