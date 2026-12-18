import { spawn } from 'child_process';

const port = 4179;
const proc = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], {
  stdio: ['ignore', 'pipe', 'pipe'],
});

async function waitForServer(url, timeoutMs = 10000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const r = await fetch(url);
      if (r.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error('Preview server did not start in time');
}

try {
  await waitForServer(`http://127.0.0.1:${port}/`);
  const pages = [
    '/',
    '/about',
    '/contact',
    '/certificate',
    '/certificates',
    '/get-quote',
    '/rfq',
    '/products/flanges-manufactured-in-mumbai',
    '/products/forged-fittings-stockist-in-mumbai',
    '/products/butt-weld-fittings-manufactured-in-mumbai',
    '/materials',
    '/materials/stainless-steel',
    '/dimensions/flanges',
    '/dimensions/pipes-tubes',
  ];

  const checkedAssets = new Set();
  for (const p of pages) {
    const res = await fetch(`http://127.0.0.1:${port}${p}`);
    if (res.status !== 200) throw new Error(`${p} returned ${res.status}`);
    const html = await res.text();
    const assetMatches = [...html.matchAll(/(?:src|href)=["'](\/(?:assets|logo)\/[^"'#?]+)["']/gi)].map((m) => m[1]);
    for (const a of assetMatches) {
      if (checkedAssets.has(a)) continue;
      checkedAssets.add(a);
      const aRes = await fetch(`http://127.0.0.1:${port}${a}`);
      if (aRes.status !== 200) throw new Error(`Asset ${a} referenced in ${p} returned ${aRes.status}`);
    }
    console.log(`[PASS] ${p} -> 200 (${assetMatches.length} root assets checked)`);
  }

  for (const extra of ['/assets/Company%20Brochure.pdf', '/assets/certificates/FINAL%20COPY%20APOLLO%20FORGE%20AND%20FITTING.pdf', '/robots.txt', '/sitemap.xml', '/404.html']) {
    const res = await fetch(`http://127.0.0.1:${port}${extra}`);
    if (res.status !== 200) throw new Error(`${extra} returned ${res.status}`);
    console.log(`[PASS] ${extra} -> 200`);
  }

  console.log(`\nLIVE VITE PREVIEW CHECK PASSED (${pages.length} routes, ${checkedAssets.size} unique root assets verified)!`);
} finally {
  proc.kill();
}
