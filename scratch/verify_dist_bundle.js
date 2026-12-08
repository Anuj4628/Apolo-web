const fs = require('fs');
const path = require('path');

// 1. Verify main.js syntax using vm.Script or node --check
const distAssets = fs.readdirSync('dist/assets');
const mainJsFile = distAssets.find(f => /^main-.*\.js$/.test(f));
const mainCssFile = distAssets.find(f => /^main-.*\.css$/.test(f));

console.log('Compiled main JS:', mainJsFile);
console.log('Compiled main CSS:', mainCssFile);

const jsContent = fs.readFileSync(path.join('dist/assets', mainJsFile), 'utf8');
const cssContent = fs.readFileSync(path.join('dist/assets', mainCssFile), 'utf8');

console.log('JS contains apolloCustomCursor:', jsContent.includes('apolloCustomCursor'));
console.log('JS contains apollo-cursor-ring:', jsContent.includes('apollo-cursor-ring'));
console.log('JS contains fine pointer check:', jsContent.includes('(hover: hover) and (pointer: fine)'));

console.log('CSS contains .apollo-cursor:', cssContent.includes('.apollo-cursor'));
console.log('CSS contains .apollo-cursor-ring:', cssContent.includes('.apollo-cursor-ring'));
console.log('CSS contains .float-btn-instagram:', cssContent.includes('.float-btn-instagram'));
console.log('CSS contains .float-btn-whatsapp:', cssContent.includes('.float-btn-whatsapp'));
console.log('CSS contains .float-btn-phone:', cssContent.includes('.float-btn-phone'));
console.log('CSS contains hover:none cursor hide:', cssContent.includes('hover:none') || cssContent.includes('hover: none'));

// 2. Verify every dist/*.html references the compiled main CSS and main JS and has exact dock markup
const htmlFiles = [
  'index.html',
  'about.html',
  'materials.html',
  'contact.html',
  'certificate.html',
  'get-quote.html',
  'product-materials.html'
];

for (const f of htmlFiles) {
  const html = fs.readFileSync(path.join('dist', f), 'utf8');
  const hasJs = html.includes(mainJsFile);
  const hasCss = html.includes(mainCssFile);
  const dockMatch = html.match(/<aside class="floating-contact-dock"[\s\S]*?<\/aside>/);
  const links = dockMatch ? [...dockMatch[0].matchAll(/href="([^"]+)"/g)].map(m => m[1]) : [];
  const targets = dockMatch ? [...dockMatch[0].matchAll(/<a\s[\s\S]*?>/g)].map(m => m[0].includes('target="_blank"') && m[0].includes('rel="noopener noreferrer"')) : [];
  const tooltips = dockMatch ? [...dockMatch[0].matchAll(/<span class="float-tooltip">([^<]+)<\/span>/g)].map(m => m[1]) : [];
  console.log(f, { hasJs, hasCss, links, targets, tooltips });
}
