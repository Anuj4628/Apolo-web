const fs = require('fs');
const path = require('path');

const distAssets = fs.readdirSync('dist/assets');
const pmJs = distAssets.find(f => /^product-materials-.*\.js$/.test(f));
const mainCss = distAssets.find(f => /^main-.*\.css$/.test(f));

const idxSrc = fs.readFileSync('index.html', 'utf8');
const idxDist = fs.readFileSync('dist/index.html', 'utf8');
const catSrc = fs.readFileSync('catalog-data.js', 'utf8');
const pmDistContent = fs.readFileSync(path.join('dist/assets', pmJs), 'utf8');
const cssDistContent = fs.readFileSync(path.join('dist/assets', mainCss), 'utf8');

const oldRefs = [
  'pipes-tubes.webp',
  'bars-rods.webp',
  '/assets/our product new images/pipe.png',
  '/assets/hero-products/rods-bars-hero.jpg',
  '/assets/our product new images/bars.png'
];

const foundOld = [];
for (const ref of oldRefs) {
  if (idxSrc.includes(ref)) foundOld.push('index.html: ' + ref);
  if (idxDist.includes(ref)) foundOld.push('dist/index.html: ' + ref);
  if (catSrc.includes(ref)) foundOld.push('catalog-data.js: ' + ref);
  if (pmDistContent.includes(ref)) foundOld.push('dist/' + pmJs + ': ' + ref);
}

const pipesCopied = fs.existsSync('dist/assets/images/products/pipes-tubes.jpg') &&
  fs.statSync('dist/assets/images/products/pipes-tubes.jpg').size === 476131;
const barsCopied = fs.existsSync('dist/assets/images/products/rods-bars.jpg') &&
  fs.statSync('dist/assets/images/products/rods-bars.jpg').size === 530252;

const checks = {
  foundOld,
  pipesCopied,
  barsCopied,
  idxSrcPipes: idxSrc.includes('assets/images/products/pipes-tubes.jpg'),
  idxSrcBars: idxSrc.includes('assets/images/products/rods-bars.jpg'),
  catPipesHero: catSrc.includes('"heroImage": "/assets/images/products/pipes-tubes.jpg"'),
  catBarsHero: catSrc.includes('"heroImage": "/assets/images/products/rods-bars.jpg"'),
  pmDistHasCoverClass: pmDistContent.includes('pm-showcase-media--cover'),
  pmDistPipesHero: pmDistContent.includes('/assets/images/products/pipes-tubes.jpg'),
  pmDistBarsHero: pmDistContent.includes('/assets/images/products/rods-bars.jpg'),
  cssHasCoverRule: cssDistContent.includes('.pm-showcase-media--cover'),
  cssHasBarsRule: cssDistContent.includes('[data-product=bars]') || cssDistContent.includes('[data-product="bars"]')
};

console.log(checks);

if (
  foundOld.length > 0 ||
  !pipesCopied ||
  !barsCopied ||
  !checks.idxSrcPipes ||
  !checks.idxSrcBars ||
  !checks.catPipesHero ||
  !checks.catBarsHero ||
  !checks.pmDistHasCoverClass ||
  !checks.pmDistPipesHero ||
  !checks.pmDistBarsHero ||
  !checks.cssHasCoverRule ||
  !checks.cssHasBarsRule
) {
  process.exit(1);
}
