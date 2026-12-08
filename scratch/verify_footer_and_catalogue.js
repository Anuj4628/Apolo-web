const fs = require('fs');

const allPages = [
  'index.html',
  'about.html',
  'materials.html',
  'contact.html',
  'certificate.html',
  'get-quote.html',
  'product-materials.html'
];

const cataloguePages = ['index.html', 'about.html', 'contact.html'];

const expectedTels = [
  { href: 'tel:+919833066465', text: '+91 98330 66465', id: 'textTel1' },
  { href: 'tel:+918875333066', text: '+91 88753 33066', id: 'textTel2' },
  { href: 'tel:+912267521183', text: '+91 22 6752 1183', id: 'textTel3' },
  { href: 'tel:+912266541028', text: '+91 22 6654 1028', id: 'textTel4' }
];

const errors = [];

for (const dir of ['.', 'dist']) {
  for (const f of allPages) {
    const p = `${dir}/${f}`;
    const html = fs.readFileSync(p, 'utf8');
    const footerStart = html.indexOf('<footer');
    const footerEnd = html.indexOf('</footer>') + '</footer>'.length;
    const footer = html.slice(footerStart, footerEnd);

    // Check order & presence of 4 telephone numbers + copy targets
    let lastPos = -1;
    for (const t of expectedTels) {
      const idx = footer.indexOf(`href="${t.href}"`);
      const textIdx = footer.indexOf(`id="${t.id}">${t.text}<`);
      const copyIdx = footer.indexOf(`data-copy-target="${t.id}"`);
      if (idx === -1 || textIdx === -1 || copyIdx === -1 || idx <= lastPos) {
        errors.push(`Footer tel mismatch (${t.text}) in ${p}`);
      }
      lastPos = idx;
    }

    // Check old footer number +91 99875 86677 / +91 22 6659 5861 not inside footer
    if (footer.includes('99875') || footer.includes('6659 5861')) {
      errors.push(`Old number still inside footer in ${p}`);
    }

    // Check footer WhatsApp icon + link open 919833066465
    const waLinks = footer.match(/href="https:\/\/wa\.me\/919833066465"/g) || [];
    if (waLinks.length !== 2 || !footer.includes('id="textWhatsApp">+91 98330 66465<')) {
      errors.push(`Footer WhatsApp icon/link mismatch in ${p} (count=${waLinks.length})`);
    }

    // Check Download Catalogue buttons
    const catCount = (html.match(/download="Apollo-Forge-Company-Catalogue\.pdf"/g) || []).length;
    const pdfHrefCount = (html.match(/href="assets\/Company%20Brochure\.pdf"/g) || []).length;
    if (cataloguePages.includes(f)) {
      const expectedCount = f === 'index.html' ? 4 : 1;
      if (catCount !== expectedCount || pdfHrefCount !== expectedCount) {
        errors.push(`Catalogue count mismatch in ${p}: cat=${catCount}, href=${pdfHrefCount}`);
      }
    } else if (catCount !== 0) {
      errors.push(`Unexpected catalogue button in ${p}`);
    }
  }
}

// Verify Contact page team section untouched (Harish Prajapati still has +91 99875 86677)
const contactDist = fs.readFileSync('dist/contact.html', 'utf8');
if (!contactDist.includes('Harish Prajapati</p>\n          <div class="team-card-links">\n            <a href="tel:+919987586677"') &&
    !contactDist.includes('tel:+919987586677')) {
  errors.push('Contact page Director number accidentally altered');
}

// Verify PDF copied identically to dist/assets
const srcPdf = fs.statSync('assets/Company Brochure.pdf').size;
const distPdf = fs.existsSync('dist/assets/Company Brochure.pdf')
  ? fs.statSync('dist/assets/Company Brochure.pdf').size
  : 0;
if (srcPdf !== distPdf || srcPdf === 0) {
  errors.push(`PDF copy mismatch: src=${srcPdf}, dist=${distPdf}`);
}

console.log({ srcPdf, distPdf, errors });
if (errors.length > 0) process.exit(1);
