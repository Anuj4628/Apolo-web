const fs = require('fs');

const files = [
  'index.html',
  'about.html',
  'materials.html',
  'contact.html',
  'certificate.html',
  'get-quote.html',
  'product-materials.html'
];

for (const f of files) {
  let c = fs.readFileSync(f, 'utf8');
  c = c.replace(/\/logo\/apollo-forge-and-fittings-logo\.jpg/g, '/logo/apollo-forge-and-fitting-logo.jpg');
  c = c.replace(/Apollo Forge and Fittings - An ISO 9001:2015 Certified Company/g, 'Apollo Forge and Fitting - An ISO 9001:2015 Certified Company');
  fs.writeFileSync(f, c, 'utf8');
  console.log('Updated logo in:', f);
}
