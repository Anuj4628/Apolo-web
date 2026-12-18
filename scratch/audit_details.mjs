import fs from 'fs';
import path from 'path';

const htmlFiles = ['index.html', 'about.html', 'contact.html', 'certificate.html', 'get-quote.html', 'materials.html', 'product-materials.html', 'dimensions.html'];

console.log('=== 1. HEAD & SEO TAGS AUDIT ===');
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const hasBase = /<base\s+href="\/"/i.test(html);
  const title = (html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1]?.trim();
  const hasDesc = /<meta\s+name="description"/i.test(html);
  const hasCanonical = /<link\s+rel="canonical"/i.test(html);
  const hasOg = /<meta\s+property="og:/i.test(html);
  console.log(`${file}: base=${hasBase}, canonical=${hasCanonical}, og=${hasOg}, desc=${hasDesc}, title="${title}"`);
}

console.log('\n=== 2. RELATIVE LINKS (without leading / or # or protocol) IN HTML ===');
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const rels = new Set();
  const regex = /(?:href|src)=["']([^"'#][^"']*)["']/gi;
  let m;
  while ((m = regex.exec(html)) !== null) {
    const val = m[1].trim();
    if (/^(https?:|mailto:|tel:|javascript:|data:|\/)/i.test(val)) continue;
    rels.add(val);
  }
  console.log(`${file}: ${rels.size} relative refs ->`, [...rels]);
}

console.log('\n=== 3. CHECKING ALL CATALOG/MATERIALS/DIMENSIONS DATA ASSETS EXIST IN dist/ ===');
const dataFiles = ['catalog-data.js', 'materials-data.js', 'dimensions-data.js', 'product-materials.js', 'dimensions.js', 'main.js'];
const missingInDist = [];
for (const df of dataFiles) {
  const txt = fs.readFileSync(df, 'utf8');
  const regex = /["']((?:\/)?(?:assets|logo)\/[^"']+\.(?:png|jpe?g|webp|svg|pdf|avif))["']/gi;
  let m;
  while ((m = regex.exec(txt)) !== null) {
    const rel = m[1].replace(/^\//, '');
    if (!fs.existsSync(path.join('dist', rel))) {
      missingInDist.push(`${df}: dist/${rel}`);
    }
  }
}
console.log('Missing dynamic assets in dist/:', missingInDist.length ? [...new Set(missingInDist)] : 'NONE');

console.log('\n=== 4. CHECKING CERTIFICATE PDFs & DOWNLOADS ===');
const certHtml = fs.readFileSync('certificate.html', 'utf8');
const pdfMatches = certHtml.match(/["'][^"']*\.pdf["']/gi) || [];
console.log('Certificate HTML PDFs:', pdfMatches);
for (const fn of htmlFiles) {
  const txt = fs.readFileSync(fn, 'utf8');
  const pdfs = txt.match(/href=["'][^"']*\.pdf["']/gi) || [];
  if (pdfs.length) console.log(fn, 'PDFs:', pdfs);
}
