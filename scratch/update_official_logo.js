const fs = require('fs');

const srcLogo = 'C:/Users/anujm/.gemini/antigravity/brain/e8b43bac-630f-4722-b2d4-12befa86d873/.user_uploaded/media_1796726946857_71d19377.jpg';
const destLogo = 'logo/apollo-forge-and-fittings-logo.jpg';

fs.copyFileSync(srcLogo, destLogo);
console.log('Copied logo to:', destLogo, fs.statSync(destLogo).size, 'bytes');

const files = [
  'index.html',
  'about.html',
  'materials.html',
  'contact.html',
  'certificate.html',
  'get-quote.html',
  'product-materials.html'
];

for (const f of files) {
  let content = fs.readFileSync(f, 'utf8');
  const orig = content;

  // Replace Navbar logo img attributes cleanly
  content = content.replace(
    /src="\/logo\/Apollo Forge & Fitting Logo\.png"(\s+alt="[^"]*"\s+class="apollo-brand-img"\s+width=")1024("\s+height=")416(")/g,
    'src="/logo/apollo-forge-and-fittings-logo.jpg"$11024$2342$3'
  );

  // Replace Footer logo img attributes cleanly
  content = content.replace(
    /src="\/logo\/Apollo Forge &amp; Fitting Logo\.png"(\s+alt="[^"]*"\s+class="footer-brand-logo"\s+width=")1024("\s+height=")416(")/g,
    'src="/logo/apollo-forge-and-fittings-logo.jpg"$11024$2342$3'
  );

  // Also update alt text consistently to reflect APOLLO FORGE AND FITTINGS
  content = content.replace(
    /alt="Apollo Forge and Fitting - Steel Makes World Around Us"/g,
    'alt="Apollo Forge and Fittings - An ISO 9001:2015 Certified Company"'
  );

  if (content === orig) {
    throw new Error('No replacements made in ' + f);
  }
  fs.writeFileSync(f, content, 'utf8');
  console.log('Updated logo references in:', f);
}
