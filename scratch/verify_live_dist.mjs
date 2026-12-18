import http from 'http';
import fs from 'fs';
import path from 'path';

const distDir = path.resolve('dist');
const htaccess = fs.readFileSync(path.join(distDir, '.htaccess'), 'utf8');

console.log('Checking dist root hosting files:');
for (const reqFile of ['.htaccess', '404.html', 'robots.txt', 'sitemap.xml', 'index.html', 'about.html', 'contact.html', 'certificate.html', 'get-quote.html', 'product-materials.html', 'materials.html', 'dimensions.html']) {
  const full = path.join(distDir, reqFile);
  if (!fs.existsSync(full)) {
    throw new Error(`Missing required production file: dist/${reqFile}`);
  }
  console.log(`  OK dist/${reqFile} (${fs.statSync(full).size} bytes)`);
}

// Simulate Apache .htaccess rewrite rules cleanly against dist/ on a local HTTP server and probe every route!
function resolveApacheDist(urlPath) {
  const cleanUrl = urlPath.split('?')[0];
  if (cleanUrl !== '/' && cleanUrl.endsWith('/')) {
    const target = path.join(distDir, cleanUrl.slice(1));
    if (!fs.existsSync(target) || !fs.statSync(target).isDirectory()) {
      return { status: 301, redirect: cleanUrl.slice(0, -1) };
    }
  }

  let mapped = cleanUrl;
  const assetAlias = mapped.match(/^\/(?:products?|materials?|dimensions?)\/(assets|logo)\/(.*)$/i);
  if (assetAlias) {
    mapped = `/${assetAlias[1]}/${assetAlias[2]}`;
  }

  const candidate = path.join(distDir, mapped === '/' ? 'index.html' : mapped.slice(1));
  if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
    return { status: 200, file: candidate };
  }

  if (/^\/about\/?$/i.test(mapped)) return { status: 200, file: path.join(distDir, 'about.html') };
  if (/^\/contact\/?$/i.test(mapped)) return { status: 200, file: path.join(distDir, 'contact.html') };
  if (/^\/certificates?\/?$/i.test(mapped)) return { status: 200, file: path.join(distDir, 'certificate.html') };
  if (/^\/(?:get-quote|rfq)\/?$/i.test(mapped)) return { status: 200, file: path.join(distDir, 'get-quote.html') };

  const isStaticExt = /\.(?:css|js|mjs|map|png|jpe?g|webp|gif|svg|ico|pdf|woff2?|ttf|eot|json|xml|txt)$/i.test(mapped);
  if (!isStaticExt) {
    if (/^\/products?(?:\/.*)?$/i.test(mapped)) return { status: 200, file: path.join(distDir, 'product-materials.html') };
    if (/^\/materials?(?:\/.*)?$/i.test(mapped)) return { status: 200, file: path.join(distDir, 'product-materials.html') };
    if (/^\/dimensions?(?:\/.*)?$/i.test(mapped)) return { status: 200, file: path.join(distDir, 'dimensions.html') };
  }

  return { status: 404, file: path.join(distDir, '404.html') };
}

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.xml': 'application/xml',
  '.txt': 'text/plain',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.pdf': 'application/pdf',
};

const server = http.createServer((req, res) => {
  const result = resolveApacheDist(decodeURIComponent(req.url));
  if (result.status === 301) {
    res.writeHead(301, { Location: result.redirect });
    res.end();
    return;
  }
  const ext = path.extname(result.file).toLowerCase();
  res.writeHead(result.status, { 'Content-Type': mimeTypes[ext] || 'application/octet-stream' });
  fs.createReadStream(result.file).pipe(res);
});

const routesToTest = [
  ['/', 200],
  ['/about', 200],
  ['/about/', 301],
  ['/about.html', 200],
  ['/contact', 200],
  ['/certificate', 200],
  ['/certificates', 200],
  ['/get-quote', 200],
  ['/rfq', 200],
  ['/products/flanges-manufactured-in-mumbai', 200],
  ['/products/forged-fittings-stockist-in-mumbai', 200],
  ['/products/butt-weld-fittings-manufactured-in-mumbai', 200],
  ['/products/fasteners-manufactured-in-mumbai', 200],
  ['/products/pipes-tubes-stockist-in-mumbai', 200],
  ['/products/sheets-plates-stockist-in-mumbai', 200],
  ['/products/rods-bars-manufactured-in-mumbai', 200],
  ['/products/dairy-pharma-fittings-stockist-in-mumbai', 200],
  ['/products/flat-bars-manufactured-in-mumbai', 200],
  ['/products/circle-stockist-in-mumbai', 200],
  ['/materials', 200],
  ['/materials/stainless-steel', 200],
  ['/materials/carbon-steel', 200],
  ['/materials/alloy-steel', 200],
  ['/materials/high-alloy-steel', 200],
  ['/materials/nickel-alloys', 200],
  ['/materials/copper', 200],
  ['/materials/titanium', 200],
  ['/materials/aluminium', 200],
  ['/materials/duplex-super-duplex', 200],
  ['/dimensions/flanges', 200],
  ['/dimensions/forge-fittings', 200],
  ['/dimensions/butt-weld-fittings', 200],
  ['/dimensions/pipes-tubes', 200],
  ['/dimensions/fasteners', 200],
  ['/logo/apollo-forge-and-fitting-logo.jpg', 200],
  ['/assets/Company Brochure.pdf', 200],
  ['/assets/Product Images/Flanges/hastelloy.jpg', 200],
  ['/robots.txt', 200],
  ['/sitemap.xml', 200],
  ['/does-not-exist-404-check', 404],
  ['/products/missing-asset.png', 404],
];

server.listen(0, '127.0.0.1', async () => {
  const { port } = server.address();
  let failures = 0;
  console.log('\nVerifying simulated Apache production responses:');
  for (const [route, expected] of routesToTest) {
    const res = await fetch(`http://127.0.0.1:${port}${encodeURI(route)}`, { redirect: 'manual' });
    const ok = res.status === expected;
    if (!ok) failures++;
    console.log(`  [${ok ? 'PASS' : 'FAIL'}] ${route} -> HTTP ${res.status} (expected ${expected})`);
  }
  server.close();
  if (failures > 0) process.exit(1);
  console.log(`\nALL ${routesToTest.length} PRODUCTION ROUTE CHECKS PASSED!`);
});
