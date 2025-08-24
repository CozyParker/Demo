// Basic check that HTML files exist and include a doctype
const fs = require('fs');
const files = ['index.html', 'about.html', 'why.html', 'customers.html', 'wishlist.html'];
let ok = true;
for (const file of files) {
  try {
    const content = fs.readFileSync(file, 'utf8');
    if (!content.toLowerCase().includes('<!doctype html>')) {
      console.error(`${file} missing doctype`);
      ok = false;
    }
  } catch (err) {
    console.error(`Cannot read ${file}:`, err.message);
    ok = false;
  }
}
if (!ok) {
  process.exitCode = 1;
} else {
  console.log('HTML files check passed.');
}
