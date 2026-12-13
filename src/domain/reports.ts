import type { Transaction } from './types';

export type ReportPeriod = 'week' | 'month';
export function dateKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}
export function reportRange(period: ReportPeriod, offset = 0, today = new Date()) {
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 12);
  if (period === 'week') start.setDate(start.getDate() - (start.getDay() + 6) % 7 + offset * 7);
  else { start.setDate(1); start.setMonth(start.getMonth() + offset); }
  const end = new Date(start);
  if (period === 'week') end.setDate(end.getDate() + 6);
  else { end.setMonth(end.getMonth() + 1); end.setDate(0); }
  return { start: dateKey(start), end: dateKey(end) };
}
export function createReport(transactions: Transaction[], period: ReportPeriod, offset = 0, today = new Date()) {
  const range = reportRange(period, offset, today);
  const records = transactions.filter(t => t.date >= range.start && t.date <= range.end)
    .sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id));
  let income = 0, expense = 0;
  const categories = new Map<string, number>();
  for (const transaction of records) {
    const cents = Math.round(transaction.amount * 100);
    if (transaction.type === 'income') income += cents;
    else { expense += cents; categories.set(transaction.category, (categories.get(transaction.category) ?? 0) + cents); }
  }
  return { period, ...range, records, income: income / 100, expense: expense / 100,
    balance: (income - expense) / 100,
    categories: [...categories].map(([category, cents]) => ({ category, amount: cents / 100,
      percent: expense ? Math.round(cents / expense * 100) : 0 })).sort((a, b) => b.amount - a.amount) };
}
export type FinanceReport = ReturnType<typeof createReport>;
export const reportMoney = (value: number) => new Intl.NumberFormat('ru-RU', {
  style: 'currency', currency: 'RUB', minimumFractionDigits: 2, maximumFractionDigits: 2,
}).format(value);
export const reportDate = (value: string) => new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric', month: 'long', year: 'numeric',
}).format(new Date(`${value}T12:00:00`));
