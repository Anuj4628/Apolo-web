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

const pipesSrc = 'C:/Users/anujm/.gemini/antigravity/brain/e8b43bac-630f-4722-b2d4-12befa86d873/.user_uploaded/media_1796729076977_d8585fc0.jpg';
const barsSrc = 'C:/Users/anujm/.gemini/antigravity/brain/e8b43bac-630f-4722-b2d4-12befa86d873/.user_uploaded/media_1796729084729_6f2e42d1.jpg';

console.log('New Pipes:', getJpgDims(pipesSrc));
console.log('New Bars:', getJpgDims(barsSrc));

fs.copyFileSync(pipesSrc, 'assets/images/products/pipes-tubes.jpg');
fs.copyFileSync(barsSrc, 'assets/images/products/rods-bars.jpg');
console.log('Copied both product images cleanly.');
