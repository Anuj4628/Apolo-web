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

console.log('SS Pipes:', getJpgDims('C:/Users/anujm/.gemini/antigravity/brain/e8b43bac-630f-4722-b2d4-12befa86d873/.user_uploaded/media_1796714450194_6de7e2a5.jpg'));
console.log('Rods & Bars:', getJpgDims('C:/Users/anujm/.gemini/antigravity/brain/e8b43bac-630f-4722-b2d4-12befa86d873/.user_uploaded/media_1796714689158_925e9364.jpg'));
