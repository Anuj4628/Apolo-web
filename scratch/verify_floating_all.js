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

let allOk = true;
for (const dir of ['.', 'dist']) {
  for (const f of files) {
    const p = `${dir}/${f}`;
    const c = fs.readFileSync(p, 'utf8');
    const docks = c.match(/class="floating-contact-dock"/g) || [];
    const igIdx = c.indexOf('https://www.instagram.com/apollo__forge?gwpx=MTFkZHgxcThobWMzMw==');
    const waIdx = c.indexOf('https://wa.me/919833066465');
    const telIdx = c.indexOf('tel:+919833066465');
    const hasTooltips =
      c.includes('<span class="float-tooltip">Instagram</span>') &&
      c.includes('<span class="float-tooltip">WhatsApp</span>') &&
      c.includes('<span class="float-tooltip">Call Us</span>');
    const orderOk = igIdx !== -1 && waIdx !== -1 && telIdx !== -1 && igIdx < waIdx && waIdx < telIdx;
    const oldFloatPhone = c.includes('floating-contact-dock') && c.slice(c.indexOf('floating-contact-dock')).includes('9987586677');
    if (docks.length !== 1 || !orderOk || !hasTooltips || oldFloatPhone) {
      allOk = false;
      console.error('FAIL:', p, { docks: docks.length, orderOk, hasTooltips, oldFloatPhone });
    } else {
      console.log('OK:', p);
    }
  }
}
if (!allOk) process.exit(1);
