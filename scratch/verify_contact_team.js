const fs = require('fs');
const path = require('path');

const contactSrc = fs.readFileSync('contact.html', 'utf8');
const contactDist = fs.readFileSync('dist/contact.html', 'utf8');
const distAssets = fs.readdirSync('dist/assets');
const contactCssFile = distAssets.find(f => /^contact-rfq-.*\.css$/.test(f));
const contactCss = fs.readFileSync(path.join('dist/assets', contactCssFile), 'utf8');

const requiredStrings = [
  'href="#teamDirectorySection"',
  'Connect With Our Team',
  'Get in touch with the right department for your business requirements.',
  'Director',
  'Mr. Harish Prajapati',
  'tel:+919987586677',
  '+91 99875 86677',
  'Manager Business Development',
  'Mr. P. Vikram',
  'tel:+919833066465',
  '+91 98330 66465',
  'mailto:apollo_forge@yahoo.com',
  'apollo_forge@yahoo.com',
  'Branch Manager &ndash; Ankleshwar',
  'Mr. Bhavesh Prajapati',
  'tel:+918209444061',
  '+91 82094 44061',
  'Sales Executive',
  'Mr. Rajesh',
  'tel:+919672589512',
  '+91 96725 89512',
  'Sr. Sales Manager',
  'Mr. C.P. Prajapati',
  'tel:+918875333066',
  '+91 88753 33066',
  'Admin Executive',
  'tel:02267521183',
  '022 6752 1183',
  'tel:02266541082',
  '022 6654 1082',
  'office-direct-phones',
  'Head Office',
  'Ground Floor, Shop No. 3, 14 Badsha Building, Falkland Road, 6th X Lane, Khetwadi, Mumbai &ndash; 400 004, India.',
  'Branch Office',
  'Ankleshwar, Gujarat &ndash; 393001',
  'id="contactHeroSection"',
  'id="teamDirectorySection"',
  'id="locationSection"',
  'id="rfqSection"',
  'id="rfqForm"',
  'id="ctaQuoteSection"',
  'id="contactSection"',
  'class="floating-contact-dock"'
];

let errors = [];
for (const s of requiredStrings) {
  if (!contactSrc.includes(s)) errors.push('Missing in SRC: ' + s);
  if (!contactDist.includes(s)) errors.push('Missing in DIST: ' + s);
}

// Verify removed orange Get in Touch section is gone
if (contactSrc.includes('contact-get-in-touch-section') || contactSrc.includes('id="contactInfoSection"')) {
  errors.push('Old Get in Touch section still present in SRC');
}
if (contactDist.includes('contact-get-in-touch-section') || contactDist.includes('id="contactInfoSection"')) {
  errors.push('Old Get in Touch section still present in DIST');
}

// Verify Apollo Orange colors used in team-directory CSS and NO leftover blue hex in team-directory rules
const teamCssSection = contactCss.slice(contactCss.indexOf('.team-directory-section'));
const hasBlueInTeamCss = /#2563eb|#1d4ed8|#3b82f6|#f3f6fb/i.test(teamCssSection);
const hasApolloOrangeInTeamCss = /#ff5a00|#e04e00|#f1f5f9/i.test(teamCssSection);

const adminCardMatch = contactSrc.match(/aria-label="Admin Executive Contact"[\s\S]*?<\/article>/);
const adminHasName = adminCardMatch ? adminCardMatch[0].includes('team-card-name') : true;
const cardCount = (contactSrc.match(/class="team-contact-card"/g) || []).length;

console.log({
  contactCssFile,
  cardCount,
  adminHasName,
  hasBlueInTeamCss,
  hasApolloOrangeInTeamCss,
  errors
});

if (errors.length > 0 || adminHasName || cardCount !== 6 || hasBlueInTeamCss || !hasApolloOrangeInTeamCss) {
  process.exit(1);
}
