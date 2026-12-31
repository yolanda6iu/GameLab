// Summarize two aligned takes for shot review. All sample data stays local.
import fs from 'node:fs';
import assert from 'node:assert/strict';

const raw = fs.readFileSync(process.argv[2]);
const [header, ...lines] = raw.toString('utf8').trim().split(/\r?\n/);
assert.equal(header, 'take_sample,final_frame,original_capsule_z_cm,retake_capsule_z_cm');
assert(lines.length > 1, 'Expected paired samples');
const rows = lines.map(line => {
  const fields = line.split(',');
  assert(fields.length === 4 && fields.every(f => f.trim() && Number.isFinite(+f)), 'Invalid sample');
  const [sample, frame, original, retake] = fields.map(Number);
  assert(Number.isInteger(sample) && Number.isInteger(frame), 'Invalid sample or frame index');
  return {sample, frame, original, retake};
});
const start = rows[0];
assert(rows.every((r,i) => r.sample === start.sample+i && r.frame === start.frame+i), 'Missing or reordered samples');
assert(start.original === start.retake, 'Takes should start at the same height');
function change(key) {
  const first = rows.find(r => r[key] !== start[key]);
  const peak = rows.reduce((m,r) => Math.max(m, Math.abs(r[key]-start[key])), 0);
  return {firstFrame:first?.frame ?? null, maxDriftCm:+peak.toFixed(3)};
}
const json = JSON.stringify({
  metric:'capsule Z', n:rows.length, frames:[start.frame,rows.at(-1).frame],
  original:change('original'), retake:change('retake')
});
console.log(json);
console.error(raw.length, 'CSV bytes ->', Buffer.byteLength(json), 'brief bytes');
