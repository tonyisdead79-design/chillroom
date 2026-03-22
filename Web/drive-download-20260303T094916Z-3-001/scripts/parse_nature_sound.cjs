const fs = require('fs');
const parser = require('@babel/parser');
const path = require('path');
const src = fs.readFileSync(path.join(__dirname, '../src/components/NatureSound.jsx'), 'utf8');
try {
  parser.parse(src, { sourceType: 'module', plugins: ['jsx'] });
  console.log('parse ok');
} catch (e) {
  console.error('parse failed', e.message, 'line', e.loc && e.loc.line, 'col', e.loc && e.loc.column);
  process.exit(1);
}
