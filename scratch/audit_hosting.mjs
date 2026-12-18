import fs from 'fs';
import path from 'path';

const htmlFiles = fs.readdirSync('.').filter((f) => f.endsWith('.html') && !f.startsWith('scratch'));
const jsFiles = ['main.js', 'product-materials.js', 'dimensions.js', 'dimensions-data.js', 'contact-rfq.js', 'catalog-data.js', 'materials-data.js'];
const cssFiles = ['style.css', 'contact-rfq.css', 'dimensions.css'];

// Build case-sensitive set of all existing relative paths on disk
const exactFiles = new Set();
const lowerToExact = new Map();

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === '.git' || entry.name === 'dist' || entry.name === 'scratch') continue;
    const full = path.join(dir, entry.name).replace(/\\/g, '/');
    if (entry.isDirectory()) {
      walk(full);
    } else {
      exactFiles.add(full);
      lowerToExact.set(full.toLowerCase(), full);
    }
  }
}
walk('.');

function resolveExact(relPath) {
  const clean = relPath.replace(/^\.\//, '').replace(/^\//, '');
  if (exactFiles.has(clean)) return { exists: true, caseMatch: true, exact: clean };
  const lc = clean.toLowerCase();
  if (lowerToExact.has(lc)) return { exists: true, caseMatch: false, exact: lowerToExact.get(lc), used: clean };
  return { exists: false, used: clean };
}

console.log('=== CHECKING ASSETS IN HTML FILES ===');
const missingHtmlAssets = [];
const caseMismatchAssets = [];
const internalRoutes = new Set();
const relativeAssetRisks = [];

for (const file of htmlFiles) {
  const content = fs.readFileSync(file, 'utf8');
  // Check src="..." and href="..."
  const regex = /(?:src|href|data-cert-src|data-cert-download)=["']([^"'#]+)(?:#[^"']*)?["']/gi;
  let m;
  while ((m = regex.exec(content)) !== null) {
    const val = decodeURIComponent(m[1]).trim();
    if (!val || val.startsWith('http://') || val.startsWith('https://') || val.startsWith('mailto:') || val.startsWith('tel:') || val.startsWith('data:') || val.startsWith('javascript:')) continue;

    // Asset check
    if (/\.(png|jpg|jpeg|webp|svg|pdf|ico|css|js)$/i.test(val.split('?')[0])) {
      const cleanVal = val.split('?')[0];
      // Check if relative path without leading slash on a page without <base> or routed via rewrite
      if (!cleanVal.startsWith('/') && !content.includes('<base href="/"')) {
        relativeAssetRisks.push(`${file}: ${val}`);
      }
      const res = resolveExact(cleanVal);
      if (!res.exists) {
        missingHtmlAssets.push(`${file}: ${val}`);
      } else if (!res.caseMatch) {
        caseMismatchAssets.push(`${file}: "${res.used}" vs disk "${res.exact}"`);
      }
    } else {
      internalRoutes.add(`${file} -> ${val}`);
    }
  }
}

console.log('Missing HTML assets:', missingHtmlAssets.length ? missingHtmlAssets : 'NONE');
console.log('Case-mismatch HTML assets:', caseMismatchAssets.length ? caseMismatchAssets : 'NONE');
console.log('HTML internal routes found:');
for (const r of [...internalRoutes].sort()) console.log('  ', r);

console.log('\n=== CHECKING ASSETS IN JS & CSS FILES ===');
const missingCodeAssets = [];
const caseMismatchCodeAssets = [];

for (const file of [...jsFiles, ...cssFiles]) {
  const content = fs.readFileSync(file, 'utf8');
  const regex = /(?:["'(]|url\(["']?)([^"')\s]+\.(?:png|jpe?g|webp|svg|pdf))["')]?/gi;
  let m;
  while ((m = regex.exec(content)) !== null) {
    const val = m[1].trim();
    if (val.startsWith('http') || val.startsWith('data:')) continue;
    // Strip ./ or / or ../
    const cleanVal = val.replace(/^(\.\.\/)+/, '').replace(/^\.\//, '').replace(/^\//, '');
    const res = resolveExact(cleanVal);
    if (!res.exists) {
      // Check if it's in public/
      const pubRes = resolveExact('public/' + cleanVal);
      if (!pubRes.exists) {
        missingCodeAssets.push(`${file}: ${val}`);
      } else if (!pubRes.caseMatch) {
        caseMismatchCodeAssets.push(`${file}: "${pubRes.used}" vs disk "${pubRes.exact}"`);
      }
    } else if (!res.caseMatch) {
      caseMismatchCodeAssets.push(`${file}: "${res.used}" vs disk "${res.exact}"`);
    }
  }
}

console.log('Missing JS/CSS assets (deduped):', [...new Set(missingCodeAssets)].slice(0, 30));
console.log('Total missing JS/CSS assets:', new Set(missingCodeAssets).size);
console.log('Case-mismatch JS/CSS assets:', [...new Set(caseMismatchCodeAssets)]);
