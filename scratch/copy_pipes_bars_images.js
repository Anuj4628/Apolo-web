const fs = require('fs');

function getJpgDims(file) {
  const buf = fs.readFileSync(file);
  let i = 2;
  while (i < buf.length) {
    if (buf[i] !== 0xff) break;
    const marker = buf[i + 1];
    const len = buf.readUInt16BE(i + 2);
    if (marker === 0xc0 || marker === 0xc2) {
      return { width: buf.readUInt16BE(i + 7), height: buf.readUInt16BE(i + 5), size: buf.length };
    }
    i += 2 + len;
  }
  return { size: buf.length };
}

const firstSrc = 'C:/Users/anujm/.gemini/antigravity/brain/e8b43bac-630f-4722-b2d4-12befa86d873/.user_uploaded/media_1796715362773_94c16a95.jpg';
const secondSrc = 'C:/Users/anujm/.gemini/antigravity/brain/e8b43bac-630f-4722-b2d4-12befa86d873/.user_uploaded/media_1796715430792_348ad28c.jpg';

console.log('1st (Rods & Bars):', getJpgDims(firstSrc));
console.log('2nd (Pipes & Tubes):', getJpgDims(secondSrc));

fs.copyFileSync(firstSrc, 'assets/images/products/rods-bars.jpg');
fs.copyFileSync(secondSrc, 'assets/images/products/pipes-tubes.jpg');

console.log('Copied both files to assets/images/products/');
