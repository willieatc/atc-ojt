import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const source = readFileSync(new URL('../supabase-check/app.js', import.meta.url), 'utf8');
const AsyncFunction = Object.getPrototypeOf(async function(){}).constructor;
const bundled = html.match(/<script type="module">([\s\S]*?)<\/script>/)[1];
new AsyncFunction(bundled);
new AsyncFunction(source.replace(/^import .*?;\s*$/gm, '').replace(/import\.meta\.url/g, '"https://example.test/"'));
for (const script of [bundled, source]) {
  const start = script.indexOf('function taipeiDateISO(');
  const end = script.indexOf('uiState = {', start);
  const helpers = script.slice(start, end).replace(/(?:var|const|let)\s*$/, '');
  const { taipeiDateISO, traineeHasFormalRecords, shiftPositionOptions } =
    new Function(helpers + '\nreturn {taipeiDateISO, traineeHasFormalRecords, shiftPositionOptions};')();
  assert.equal(taipeiDateISO(new Date('2026-12-31T15:59:59Z')), '2026-12-31');
  assert.equal(taipeiDateISO(new Date('2026-12-31T16:00:00Z')), '2027-01-01');
  assert.equal(traineeHasFormalRecords({counselingRecords: []}), false);
  assert.equal(traineeHasFormalRecords({counselingRecords: [{}]}), true);
  for (const seat of ['CD', 'GC', 'LC']) assert.ok(shiftPositionOptions(seat).includes('value="' + seat + '" selected'));
  assert.ok(script.includes('STUDENT\'S COMMENTS'));
  assert.ok(!script.includes('STUDENTS COMMENTS'));
  assert.ok(!script.includes('2026-12-16'));
  assert.ok(script.includes('row.querySelector("[data-shift-position]").value'));
  assert.ok(script.includes('backend.readState(verified, defaultSettings)'));
}
console.log('Priority fix checks passed for bundle and source');
