// Reduce a local UE walk export to a reproducible prompt attachment. No network calls.
import fs from 'node:fs';
import assert from 'node:assert/strict';
const raw = fs.readFileSync(process.argv[2]);
const [header, ...lines] = raw.toString('utf8').trim().split(/\r?\n/);
assert.equal(header, 'point,ms,x,y,z,frame');
const samples = lines.map(line => {
  const fields = line.split(',');
  assert(fields.length === 6 && fields.every(x => x.trim() && Number.isFinite(+x)), 'Invalid sample');
  const [,ms,,,,frame] = fields.map(Number);
  assert(ms > 0 && Number.isInteger(frame), 'Invalid interval or frame');
  return {ms,frame};
});
assert(samples.length && samples.every((s,i) => !i || s.frame > samples[i-1].frame), 'Expected a single ordered walk');
const sorted = samples.toSorted((a,b) => a.ms-b.ms);
const idx = (samples.length-1)*0.95;
const low = sorted[Math.floor(idx)].ms;
const p95 = low + (sorted[Math.ceil(idx)].ms-low)*(idx%1);
const peak = sorted.at(-1);
const brief = {
  metric: 'callback interval (ms)', n: samples.length,
  mean: +(samples.reduce((n,s) => n+s.ms, 0)/samples.length).toFixed(2),
  p95: +p95.toFixed(2), max: peak.ms, frame: peak.frame,
  question: 'What trace would explain the spike?'
};
const json = JSON.stringify(brief);
console.log(json);
console.error(raw.length, 'CSV bytes ->', Buffer.byteLength(json), 'brief bytes');
