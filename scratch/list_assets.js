const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir)) {
    const full = path.join(dir, entry);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) results = results.concat(walk(full));
    else results.push(full + ' (' + stat.size + ' bytes, ' + stat.mtime.toISOString() + ')');
  }
  return results;
}

console.log('=== assets ===');
console.log(walk('assets').join('\n'));
console.log('=== public ===');
console.log(walk('public').join('\n'));
