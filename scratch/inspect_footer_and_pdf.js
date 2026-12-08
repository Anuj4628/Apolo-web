const fs = require('fs');

console.log('Brochure exists:', fs.existsSync('assets/Company Brochure.pdf'), fs.statSync('assets/Company Brochure.pdf').size);

const files = ['index.html', 'about.html', 'materials.html', 'contact.html', 'certificate.html', 'get-quote.html', 'product-materials.html'];
for (const f of files) {
  const c = fs.readFileSync(f, 'utf8');
  const fStart = c.indexOf('<footer');
  const fEnd = c.indexOf('</footer>') + '</footer>'.length;
  const footer = c.slice(fStart, fEnd);
  const tels = [...footer.matchAll(/href="tel:[^"]+"/g)].map(m => m[0]);
  const was = [...footer.matchAll(/href="https:\/\/wa\.me\/[^"]+"/g)].map(m => m[0]);
  console.log(f, { tels, was });
}

const cert = fs.readFileSync('certificate.html', 'utf8');
cert.split('\n').forEach((l, i) => {
  if (/\.pdf|download=/i.test(l)) console.log('cert:' + (i + 1) + ' ' + l.trim());
});
