// Run: node --test tests/menu-builder.test.cjs
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../menu-builder.html'),'utf8');
function setup(){
 const fields=Object.fromEntries(['name','tag','theme','items','frame','download','preview','status'].map(k=>[k,{}]));
 Object.assign(fields.name,{value:'Example'});fields.tag.value='Demo';fields.theme.value='forest';fields.items.value='Food | Taco | 12 | Fresh';
 const ctx=vm.createContext({document:{getElementById:id=>fields[id]}});
 vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1],ctx);
 return {fields,build:ctx.build};
}
test('valid price and grouping',()=>{const {build}=setup();const out=build('Cafe','Demo','navy','Food | Taco | 12 | Fresh');assert.match(out,/\$12\.00/);assert.match(out,/#233d61/);assert.match(out,/<h2>Food<\/h2>/)});
test('reject malformed input',()=>{const {build}=setup();for(const raw of ['', 'Food | Taco | -1 | Fresh','Food | Taco | 1.234 | Fresh','Food | Taco | 2'])assert.throws(()=>build('Cafe','','forest',raw));assert.throws(()=>build(' ','','forest','Food | Taco | 2 | Fresh'))});
test('escape untrusted text',()=>{const {build}=setup();const out=build('<script>','','forest','Food | <img> | 2 | &');assert.ok(!out.includes('<script>'));assert.ok(!out.includes('<img>'));assert.ok(out.includes('&amp;'))});
test('item limit',()=>{const {build}=setup();const row='Food | Taco | 2 | Fresh';assert.doesNotThrow(()=>build('Cafe','','forest',Array(200).fill(row).join('\n')));assert.throws(()=>build('Cafe','','forest',Array(201).fill(row).join('\n')))});
test('editing invalidates preview and regeneration restores it',()=>{const {fields}=setup();assert.equal(fields.download.disabled,false);fields.name.value='New';fields.name.oninput();assert.equal(fields.frame.srcdoc,'');assert.equal(fields.download.disabled,true);fields.preview.onclick();assert.equal(fields.download.disabled,false);assert.match(fields.frame.srcdoc,/New/)});
