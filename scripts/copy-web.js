const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const www = path.join(root, 'www');
const files = ['index.html', 'styles.css', 'app.js', 'words.js', 'audio.js'];

fs.mkdirSync(www, { recursive: true });
for (const file of files) {
  const src = path.join(root, file);
  const dst = path.join(www, file);
  if (!fs.existsSync(src)) {
    throw new Error(`Missing source file: ${file}`);
  }
  fs.copyFileSync(src, dst);
}

console.log(`Copied ${files.length} web files to www/`);
