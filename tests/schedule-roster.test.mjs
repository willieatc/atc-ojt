import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const app = readFileSync(new URL('../supabase-check/app.js', import.meta.url), 'utf8');
const sourceHtml = readFileSync(new URL('../supabase-check/index.html', import.meta.url), 'utf8');
for (const script of [html.match(/<script type="module">([\s\S]*?)<\/script>/)[1],app]) {
  const helper = script.slice(script.indexOf('function examTypeKey('),script.indexOf('function setExamModalLayout('));
  const { examTypeKey, matchingExamKey, newExamKey } = new Function(helper+'\nreturn {examTypeKey, matchingExamKey, newExamKey}')();
  const existing = { written_exam: {date:'2026-12-15',label:'學科考核',completed:true}, written_exam__sample:{date:'2026-12-24',label:'學科考核',completed:false},custom_1:{date:'2026-12-24',label:'自訂測驗'} };
  assert.equal(examTypeKey('written_exam__sample'),'written_exam');
  assert.equal(matchingExamKey(existing,'written_exam','學科考核','2026-12-15'),'written_exam');
  assert.equal(matchingExamKey(existing,'written_exam','學科考核','2026-12-24'),'written_exam__sample');
  assert.equal(matchingExamKey(existing,'written_exam','學科考核','2026-12-26'),undefined);
  assert.equal(matchingExamKey(existing,'written_exam','學科考核','2026-12-15','written_exam'),undefined);
  assert.equal(matchingExamKey(existing,'custom','自訂測驗','2026-12-24'),'custom_1');
  assert.notEqual(newExamKey('written_exam'),newExamKey('written_exam'));
  assert.ok(!script.includes('btn-batch-status'));
  assert.ok(script.includes('completed: Boolean(tr.exams[saveKey]?.completed)'));
  assert.ok(script.includes('ex.label===filter.value'));
  assert.ok(script.includes('events.forEach(ex=>{ex.completed=completed;})'));
  assert.ok(script.includes('data-jump-instructor') && script.includes('data-jump-trainee'));
}
for (const markup of [html,sourceHtml]) assert.ok(markup.includes('id="form-exam-status-batch"')&&markup.includes('id="exam-batch-panels"')&&markup.includes('id="existing-exam-filter"')&&!markup.includes('id="btn-batch-status"')&&!markup.includes('id="btn-open-exam-status-batch"'));
console.log('Schedule and linked roster checks passed');
