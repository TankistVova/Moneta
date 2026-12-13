import { reportDate, reportMoney, type FinanceReport } from './reports';

export function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]!);
}
export function reportHtml(report: FinanceReport, categoryLabel: (id: string) => string) {
  const text = escapeHtml;
  const categories = report.categories.map(c => `<tr><td>${text(categoryLabel(c.category))}</td><td>${text(reportMoney(c.amount))}</td><td>${c.percent}%</td></tr>`).join('');
  const records = report.records.map(t => `<tr><td>${text(reportDate(t.date))}</td><td>${t.type === 'income' ? 'Доход' : 'Расход'}</td><td>${text(categoryLabel(t.category))}</td><td>${text(t.note)}</td><td>${text(reportMoney(t.amount))}</td></tr>`).join('');
  return `<!DOCTYPE html><html lang="ru"><head><meta charset="utf-8"><title>Монета — отчёт</title><style>
  @page{size:A4;margin:18mm}body{font:12px Arial,sans-serif;color:#0B1E40}h1{font-size:26px;color:#0D3C91}h2{font-size:18px;margin-top:26px}table{width:100%;border-collapse:collapse;table-layout:fixed}td,th{padding:9px 5px;text-align:left;border-bottom:1px solid #E3EAF4;overflow-wrap:anywhere;vertical-align:top}th{background:#EEF3FA}thead{display:table-header-group}tr{break-inside:avoid}h2{break-after:avoid}.muted{color:#647493}.summary{font-size:15px;line-height:1.9}</style></head><body>
  <h1>Монета · ${report.period === 'week' ? 'Недельный' : 'Месячный'} отчёт</h1>
  <p>${text(reportDate(report.start))} — ${text(reportDate(report.end))}</p>
  <div class="summary">Доходы: <b>${text(reportMoney(report.income))}</b><br>Расходы: <b>${text(reportMoney(report.expense))}</b><br>Итог периода: <b>${text(reportMoney(report.balance))}</b><br>Операций: ${report.records.length}</div>
  <h2>Расходы по категориям</h2>${categories ? `<table><thead><tr><th>Категория</th><th>Сумма</th><th>Доля расходов</th></tr></thead><tbody>${categories}</tbody></table>` : '<p class="muted">Расходов за этот период нет.</p>'}
  <h2>Операции за период</h2>${records ? `<table><thead><tr><th>Дата</th><th>Тип</th><th>Категория</th><th>Комментарий</th><th>Сумма</th></tr></thead><tbody>${records}</tbody></table>` : '<p class="muted">Операций за этот период нет.</p>'}
  <p class="muted">Составлено по сохранённым операциям. Итог периода — разница доходов и расходов за выбранный период, без начального остатка.</p></body></html>`;
}
