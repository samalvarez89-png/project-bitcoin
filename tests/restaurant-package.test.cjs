// Run locally: node --test tests/restaurant-package.test.cjs
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {spawnSync}=require('node:child_process');
const root=path.resolve(__dirname,'..');
test('stage standalone builders without modifying source or overwriting output',()=>{
 const temp=fs.mkdtempSync(path.join(os.tmpdir(),'infinity-'));
 try {
  const out=path.join(temp,'candidate');
  const names=['menu-builder.html','website-builder.html'];
  const before=names.map(n=>fs.readFileSync(path.join(root,n),'utf8'));
  const run=()=>spawnSync(process.execPath,[path.join(root,'scripts/package-restaurant.cjs'),out],{encoding:'utf8'});
  const first=run();assert.equal(first.status,0,first.stderr);
  assert.deepEqual(fs.readdirSync(out).sort(),['START-HERE.txt',...names].sort());
  for(let i=0;i<names.length;i++){
   const staged=fs.readFileSync(path.join(out,names[i]),'utf8');
   assert.equal(staged,before[i].replace('<a href="business.html">Back to dashboard</a>',''));
   assert.equal(fs.readFileSync(path.join(root,names[i]),'utf8'),before[i]);
  }
  assert.match(fs.readFileSync(path.join(out,'START-HERE.txt'),'utf8'),/not cleared for sale/);
  assert.notEqual(run().status,0);
 } finally {fs.rmSync(temp,{recursive:true,force:true});}
});
