// Offline regression test. Run with node tools/check-dalbit-requests.mjs.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const window = {};
const source = new URL('../assets/js/dalbit-requests.js', import.meta.url);
vm.runInNewContext(fs.readFileSync(source, 'utf8'), {window});
const {cases, check, collarTargets} = window.DalbitRequests;
assert.equal(cases.length, 16);
assert.equal(new Set(cases.map(([tool, args]) => tool + ' ' + args)).size, 16);
assert.equal(cases.filter(([, , want, old]) => want === old).length, 13);
assert.equal(cases.filter(([, , want]) => want).length, 5);
for (const [tool, args, want] of cases) {
  assert.equal(check(tool, args) === 'accept', want, tool + ' ' + args);
}

// Additional browser checks are separate from the archived development set.
const tests = [
  ['coatcollar', '  put   PART=coat ', 'accept', 1],
  ['coatcollar', 'put PART=rain', 'accept', 0],
  ['coatcollar', 'check PART=all', 'accept', 1],
  ['coatcollar', 'check PART=coat PART=coat', 'duplicate', null],
  ['coatcollar', 'check PART=', 'format', null],
  ['coatcollar', 'check PART=coat=coat', 'format', null],
  ['coatcollar', 'undo PART=coat STEP=check', 'step', null],
  ['coatcollar', '', 'operation', null],
  ['clothfix', 'save SET=coat', 'accept', null],
  ['clothfix', 'apply PART=coat', 'key', null],
  ['clothfix', 'apply SET=rain', 'value', null],
  ['coatboth', 'check', 'fixed', null]
];
for (const [tool, args, reason, count] of tests) {
  assert.equal(check(tool, args), reason, args);
  assert.equal(collarTargets(tool, args), count, args);
}
console.log('Verified 16 archived decisions and 12 additional browser checks.');
