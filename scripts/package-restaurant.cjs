// Local-only customer staging; no publishing or external dependencies.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const dest = process.argv[2];
if (!dest) throw Error('Usage: node scripts/package-restaurant.cjs /path/to/new-private-folder');
const out = path.resolve(dest);
const rel = path.relative(root,out);
if (!rel || (!rel.startsWith('..'+path.sep) && rel !== '..' && !path.isAbsolute(rel))) throw Error('Choose a destination outside the repository.');
const marker = "<a href=\"business.html\">Back to dashboard</a>";
const files = ['menu-builder.html','website-builder.html'];
const staged = files.map(name => {
  const source = fs.readFileSync(path.join(root,name),'utf8');
  assert.equal(source.split(marker).length,2,'Expected exactly one dashboard link: '+name);
  const html = source.replace(marker,'');
  assert.ok(!html.includes('business.html'),'Internal dashboard reference');
  assert.ok(!/<(?:script|link|img)\\b[^>]*(?:src|href)\\s*=/i.test(html),'Unexpected external asset reference');
  return [name,html];
});
fs.mkdirSync(out);
for (const [name,html] of staged) fs.writeFileSync(path.join(out,name),html,{flag:'wx'});
fs.writeFileSync(path.join(out,'START-HERE.txt'), 'Restaurant toolkit — review candidate, not cleared for sale.\\nOpen either HTML builder in a modern desktop browser. Replace fictional sample text, enter four pipe-separated fields per menu row, generate preview, review, then download HTML. Keep your original inputs separately; hosting is not included. Verify prices, accessibility, and rights before publishing. No ordering or payments are provided.\\n',{flag:'wx'});
console.log('Staged '+staged.length+' builders and instructions. Browser testing and rights review still required.');
