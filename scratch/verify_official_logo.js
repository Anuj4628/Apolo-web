const fs = require('fs');
const path = require('path');

const files = [
  'index.html', 'about.html', 'materials.html', 'contact.html',
  'certificate.html', 'get-quote.html', 'product-materials.html'
];

const distAssets = fs.readdirSync('dist/assets');
const mainCss = distAssets.find(f => /^main-.*\.css$/.test(f));
const cssContent = fs.readFileSync(path.join('dist/assets', mainCss), 'utf8');

const errors = [];

const hashedLogo = distAssets.find(f => /^apollo-forge-and-fitting-logo-.*\.jpg$/.test(f));

for (const dir of ['.', 'dist']) {
  for (const f of files) {
    const p = `${dir}/${f}`;
    const c = fs.readFileSync(p, 'utf8');
    const logoRegex = dir === '.'
      ? /\/logo\/apollo-forge-and-fitting-logo\.jpg/g
      : new RegExp(`/assets/${hashedLogo}`, 'g');
    const newLogoMatches = c.match(logoRegex) || [];
    const oldLogoMatches = c.match(/Apollo Forge (&|&amp;) Fitting Logo\.png/g) || [];
    const oldHeightMatches = c.match(/height="416"/g) || [];
    const newDimsMatches = c.match(/width="1024"\s+height="342"/g) || [];
    if (newLogoMatches.length !== 2 || oldLogoMatches.length !== 0 || oldHeightMatches.length !== 0 || newDimsMatches.length !== 2) {
      errors.push({ p, newLogoMatches: newLogoMatches.length, oldLogoMatches: oldLogoMatches.length, oldHeightMatches: oldHeightMatches.length, newDimsMatches: newDimsMatches.length });
    }
  }
}

const distLogoPath = 'dist/logo/apollo-forge-and-fitting-logo.jpg';
const logoCopied = fs.existsSync(distLogoPath) && fs.statSync(distLogoPath).size === fs.statSync('logo/apollo-forge-and-fitting-logo.jpg').size;
const cssHasNewRatio = cssContent.includes('1024/342') || cssContent.includes('1024 / 342');
const cssHasOldRatio = cssContent.includes('1024/416') || cssContent.includes('1024 / 416');

console.log({ logoCopied, cssHasNewRatio, cssHasOldRatio, errors });
if (!logoCopied || !cssHasNewRatio || cssHasOldRatio || errors.length > 0) {
  process.exit(1);
}
