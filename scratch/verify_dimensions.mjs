import fs from 'fs';
import path from 'path';
import { DIMENSIONS_CATEGORIES, DIMENSIONS_CATEGORY_ORDER } from '../dimensions-data.js';

let totalSubcats = 0;
let totalTables = 0;
let totalRows = 0;
let errors = [];

const checkedFiles = ['dimensions-data.js', 'dimensions.js', 'dimensions.css', 'dimensions.html'];
for (const file of checkedFiles) {
  const txt = fs.readFileSync(file, 'utf8');
  if (/gopal/i.test(txt)) errors.push(`Forbidden reference "gopal" found in ${file}`);
  if (/rudhira/i.test(txt)) errors.push(`Forbidden reference "rudhira" found in ${file}`);
}

for (const slug of DIMENSIONS_CATEGORY_ORDER) {
  const cat = DIMENSIONS_CATEGORIES[slug];
  if (!cat) {
    errors.push(`Missing category ${slug}`);
    continue;
  }
  console.log(`Category: ${cat.shortTitle} (${slug}) -> ${cat.subcategories.length} subcategories`);
  if (!cat.productImage || !fs.existsSync(cat.productImage.src.replace(/^\//, ''))) {
    errors.push(`Missing productImage for category ${slug}`);
  }
  totalSubcats += cat.subcategories.length;

  for (const sub of cat.subcategories) {
    if (sub.diagram) {
      const diskPath = sub.diagram.src.replace(/^\//, '');
      if (!fs.existsSync(diskPath)) {
        errors.push(`Missing diagram asset: ${diskPath}`);
      }
    }

    if (sub.toleranceSections) {
      const specCount = sub.toleranceSections.reduce((a, s) => a + s.items.length, 0);
      console.log(`  - Subcategory [${sub.id}]: ${sub.toleranceSections.length} tolerance cards (${specCount} rules)`);
      continue;
    }

    totalTables += sub.tables.length;
    for (const tbl of sub.tables) {
      totalRows += tbl.rows.length;
      const colKeys = tbl.columns.map((c) => c.key);

      // Verify leaf count against top headerGroup effective colSpan if present
      if (tbl.headerGroups && tbl.headerGroups.length > 0) {
        // Compute occupied grid width using row/col spans
        const numHeaderRows = tbl.headerGroups.length;
        const grid = Array.from({ length: numHeaderRows }, () => []);
        for (let r = 0; r < numHeaderRows; r++) {
          let cIdx = 0;
          for (const cell of tbl.headerGroups[r]) {
            while (grid[r][cIdx]) cIdx++;
            const rs = cell.rowSpan || 1;
            const cs = cell.colSpan || 1;
            for (let rr = r; rr < r + rs; rr++) {
              for (let cc = cIdx; cc < cIdx + cs; cc++) {
                if (!grid[rr]) grid[rr] = [];
                if (grid[rr][cc]) {
                  errors.push(`Header overlap in table ${tbl.id} at (${rr}, ${cc})`);
                }
                grid[rr][cc] = cell.label;
              }
            }
            cIdx += cs;
          }
        }
        const maxHeaderCols = Math.max(...grid.map((row) => row.length));
        if (maxHeaderCols !== colKeys.length) {
          errors.push(`Table ${tbl.id}: header spans ${maxHeaderCols} cols but columns.length is ${colKeys.length}`);
        }
      }

      tbl.rows.forEach((row, idx) => {
        for (const k of colKeys) {
          if (row[k] === undefined || row[k] === null || row[k] === '') {
            errors.push(`Table ${tbl.id} row ${idx} missing key "${k}"`);
          }
        }
      });

      console.log(`  - Subcategory [${sub.id}] -> Table "${tbl.id}": ${tbl.rows.length} rows x ${colKeys.length} cols`);
    }
  }
}

console.log('\nSummary:');
console.log(`Categories: ${DIMENSIONS_CATEGORY_ORDER.length}`);
console.log(`Subcategories: ${totalSubcats}`);
console.log(`Dimension Tables: ${totalTables}`);
console.log(`Data Rows: ${totalRows}`);

if (errors.length > 0) {
  console.error('\nFAILURES:\n' + errors.join('\n'));
  process.exit(1);
} else {
  console.log('\nALL INTEGRITY CHECKS PASSED!');
}
