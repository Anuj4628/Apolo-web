const fs = require('fs');
const files = ['index.html', 'about.html', 'materials.html', 'contact.html', 'certificate.html', 'get-quote.html', 'product-materials.html'];
for (const f of files) {
  const c = fs.readFileSync(f, 'utf8');
  const start = c.indexOf('<aside class="floating-contact-dock"');
  const end = c.indexOf('</aside>', start) + '</aside>'.length;
  console.log('=== ' + f + ' ===');
  console.log(c.substring(start, end));
}
