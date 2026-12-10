const fs = require('fs');
const path = require('path');

for (const dir of ['assets/Dimension SS', 'assets/dimension pdf', 'assets/dimension diagram']) {
  console.log('=== ' + dir + ' ===');
  if (fs.existsSync(dir)) {
    const items = fs.readdirSync(dir, { withFileTypes: true });
    for (const item of items) {
      const full = path.join(dir, item.name);
      if (item.isDirectory()) {
        console.log(' [DIR]', item.name);
        fs.readdirSync(full).forEach(sub => console.log('   ', sub, fs.statSync(path.join(full, sub)).size));
      } else {
        console.log(' ', item.name, fs.statSync(full).size);
      }
    }
  } else {
    console.log(' MISSING');
  }
}
