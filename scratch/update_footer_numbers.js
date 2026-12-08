const fs = require('fs');

const files = [
  'index.html',
  'about.html',
  'materials.html',
  'contact.html',
  'certificate.html',
  'get-quote.html',
  'product-materials.html'
];

const copySvg = `<svg class="copy-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                    </svg>
                    <span class="copy-tooltip">Copy</span>`;

const newFooterTelAndWa = `<!-- Telephone Numbers -->
            <li class="footer-contact-item">
              <div class="f-contact-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
              </div>
              <div class="f-contact-body">
                <span class="f-contact-label">Telephone</span>
                <div class="f-phone-row">
                  <a href="tel:+919833066465" class="f-contact-link" id="textTel1">+91 98330 66465</a>
                  <button type="button" class="f-copy-btn" data-copy-target="textTel1" aria-label="Copy Telephone Number 1" title="Copy Number">
                    ${copySvg}
                  </button>
                </div>
                <div class="f-phone-row">
                  <a href="tel:+918875333066" class="f-contact-link" id="textTel2">+91 88753 33066</a>
                  <button type="button" class="f-copy-btn" data-copy-target="textTel2" aria-label="Copy Telephone Number 2" title="Copy Number">
                    ${copySvg}
                  </button>
                </div>
                <div class="f-phone-row">
                  <a href="tel:+912267521183" class="f-contact-link" id="textTel3">+91 22 6752 1183</a>
                  <button type="button" class="f-copy-btn" data-copy-target="textTel3" aria-label="Copy Telephone Number 3" title="Copy Number">
                    ${copySvg}
                  </button>
                </div>
                <div class="f-phone-row">
                  <a href="tel:+912266541028" class="f-contact-link" id="textTel4">+91 22 6654 1028</a>
                  <button type="button" class="f-copy-btn" data-copy-target="textTel4" aria-label="Copy Telephone Number 4" title="Copy Number">
                    ${copySvg}
                  </button>
                </div>
              </div>
            </li>

            <!-- Direct Contact / WhatsApp -->
            <li class="footer-contact-item">
              <a href="https://wa.me/919833066465" target="_blank" rel="noopener noreferrer" class="f-contact-icon f-icon-whatsapp" aria-label="Chat on WhatsApp with Apollo Forge" style="text-decoration: none;">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                </svg>
              </a>
              <div class="f-contact-body">
                <span class="f-contact-label">Direct Contact / WhatsApp</span>
                <div class="f-phone-row">
                  <a href="https://wa.me/919833066465" target="_blank" rel="noopener noreferrer" class="f-contact-link" id="textWhatsApp">+91 98330 66465</a>
                  <button type="button" class="f-copy-btn" data-copy-target="textWhatsApp" aria-label="Copy WhatsApp Number" title="Copy Number">
                    ${copySvg}
                  </button>
                </div>
              </div>
            </li>

            `;

const blockRegex = /<!-- Telephone Numbers -->[\s\S]*?(?=<!-- Email Address -->)/;

for (const f of files) {
  const original = fs.readFileSync(f, 'utf8');
  if (!blockRegex.test(original)) {
    throw new Error('Block not found in ' + f);
  }
  const updated = original.replace(blockRegex, newFooterTelAndWa);
  fs.writeFileSync(f, updated, 'utf8');
  console.log('Updated footer in:', f);
}
