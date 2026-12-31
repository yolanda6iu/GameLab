// Run offline with node tools/check-dalbit-batch.mjs.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const window={};
const src=fs.readFileSync(new URL('../assets/js/dalbit-batch.js',import.meta.url),'utf8');
vm.runInNewContext(src,{window});
const {compare}=window.DalbitBatch;
for(const pass of [1,2]){
  for(const protect of [false,true]){
    const rows=compare(pass,protect,new Set());
    const n=key=>rows.filter(r=>r.decision===key).length;
    assert.equal(new Set(rows.map(r=>r.id)).size,12);
    assert.equal(n('locked'),protect?6:0);
    assert.equal(n('revise'),3);
    assert.equal(n('review'),pass===2&&!protect?6:3);
    for(const row of rows){
      assert.ok([row.before,row.after].every(x=>Number.isFinite(x)&&x>=0));
      if(row.decision==='locked')assert.ok(protect&&row.carry);
      if(row.decision==='revise')assert.ok(row.after>row.before);
      if(row.decision==='review')assert.ok(row.after<row.before);
    }
  }
}
const held=new Set(['A_CS_TakeHighWrap']);
assert.equal(compare(1,true,held).find(r=>held.has(r.id)).decision,'held');
assert.equal(compare(1,true,held).find(r=>r.id==='A_CS_TakeLowWrap').after,15.39);
assert.equal(compare(2,false,held).find(r=>r.id==='A_CS_TakeLowWrap').after,5.65);
console.log('Shelf replay passed both revisions, locked and unlocked variants, and manual holds.');
