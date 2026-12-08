const fs = require('fs');
const path = require('path');

function getJpgDims(file) {
  const buf = fs.readFileSync(file);
  let i = 2;
  while (i < buf.length) {
    if (buf[i] !== 0xff) break;
    const marker = buf[i + 1];
    const len = buf.readUInt16BE(i + 2);
    if (marker === 0xc0 || marker === 0xc2) {
      return { width: buf.readUInt16BE(i + 7), height: buf.readUInt16BE(i + 5), size: buf.length };
    }
    i += 2 + len;
  }
  return { size: buf.length };
}

console.log('Attached logo:', getJpgDims('C:/Users/anujm/.gemini/antigravity/brain/e8b43bac-630f-4722-b2d4-12befa86d873/.user_uploaded/media_1796726946857_71d19377.jpg'));

console.log('=== logo/ ===');
if (fs.existsSync('logo')) {
  fs.readdirSync('logo').forEach(f => console.log(' ', f, fs.statSync(path.join('logo', f)).size));
}

const files = [
  'index.html', 'about.html', 'materials.html', 'contact.html',
  'certificate.html', 'get-quote.html', 'product-materials.html',
  'product-materials.js', 'main.js', 'style.css', 'contact-rfq.css'
];

for (const f of files) {
  const lines = fs.readFileSync(f, 'utf8').split('\n');
  lines.forEach((l, i) => {
    if (/Apollo Forge.*Logo|brand-img|footer-brand-logo|footer-brand-img|footer-logo-img|favicon/i.test(l)) {
      console.log(`${f}:${i + 1}: ${l.trim()}`);
    }
  });
}
