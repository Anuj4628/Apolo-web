const fs = require('fs');
for (const f of ['index.html', 'about.html', 'contact.html', 'style.css', 'contact-rfq.css']) {
  const c = fs.readFileSync(f, 'utf8');
  const matches = [...c.matchAll(/#[0-9a-fA-F]{3,6}|rgb\([^)]+\)/g)].map(m => m[0].toLowerCase());
  const counts = {};
  matches.forEach(m => { counts[m] = (counts[m] || 0) + 1; });
  console.log('=== ' + f + ' top colors ===');
  console.log(Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 18));
}
const addrSearch = fs.readFileSync('contact.html', 'utf8').match(/Badsha|Khetwadi|Ankleshwar|6654|6752|98330|99875/gi);
console.log('Address/phone mentions in contact.html:', addrSearch);
