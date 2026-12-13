/* global __dirname */
const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');
function load(name) {
  const file = path.resolve(__dirname, '../src/domain', name + '.ts');
  const source = ts.transpileModule(fs.readFileSync(file, 'utf8'), { compilerOptions: {
    target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS,
  } }).outputText;
  const module = { exports: {} };
  vm.runInThisContext('(function(require,module,exports){' + source + '\n})', { filename: file })(
    name => load(name.replace('./', '')), module, module.exports);
  return module.exports;
}
const { reportRange, createReport } = load('reports');
const { reportHtml } = load('report-html');
test('calendar weeks start on Monday and include Sunday across year boundaries', () => {
  assert.deepEqual(reportRange('week', 0, new Date(2026, 11, 13, 1)), { start: '2026-12-07', end: '2026-12-13' });
  assert.deepEqual(reportRange('week', 0, new Date(2027, 0, 1)), { start: '2026-12-28', end: '2027-01-03' });
  assert.deepEqual(reportRange('week', -1, new Date(2026, 11, 14)), { start: '2026-12-07', end: '2026-12-13' });
});
test('calendar months handle leap years and previous-year navigation', () => {
  assert.deepEqual(reportRange('month', 0, new Date(2024, 1, 29)), { start: '2024-02-01', end: '2024-02-29' });
  assert.deepEqual(reportRange('month', -1, new Date(2027, 0, 31)), { start: '2026-12-01', end: '2026-12-31' });
});
const record = (id, amount, date, type = 'expense') => ({ id, amount, date, type, category: 'products', note: '<script>" & тест</script>' });
test('reports include boundary days, exclude adjacent dates and sum money in kopecks', () => {
  const records = [record('a', 0.1, '2026-12-07'), record('b', 0.2, '2026-12-13'),
    record('c', 10, '2026-12-10', 'income'), record('d', 500, '2026-12-06'), record('e', 600, '2026-12-14')];
  const original = JSON.stringify(records);
  const report = createReport(records, 'week', 0, new Date(2026, 11, 13));
  assert.equal(report.records.length, 3);
  assert.equal(report.expense, 0.3);
  assert.equal(report.balance, 9.7);
  assert.equal(report.categories[0].percent, 100);
  assert.equal(JSON.stringify(records), original);
});
test('empty reports contain finite zero totals and printable empty states', () => {
  const report = createReport([], 'month');
  assert.equal(report.income, 0); assert.equal(report.expense, 0); assert.equal(report.balance, 0);
  assert.deepEqual(report.categories, []);
  assert.match(reportHtml(report, id => id), /Операций за этот период нет/);
});
test('PDF contains every selected record and escapes user text and category labels', () => {
  const report = createReport([record('a', 125.5, '2026-12-13')], 'week', 0, new Date(2026, 11, 13));
  const html = reportHtml(report, () => '<Категория>');
  assert.ok(html.includes('125,50'));
  assert.ok(html.includes('&lt;Категория&gt;'));
  assert.ok(html.includes('&lt;script&gt;&quot; &amp; тест&lt;/script&gt;'));
  assert.ok(!html.includes('<script>'));
  assert.ok(html.includes('Недельный отчёт'));
});
