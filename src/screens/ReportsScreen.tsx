import { useState } from 'react';
import { ActivityIndicator, Alert, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { createReport, reportDate, reportMoney, type ReportPeriod } from '../domain/reports';
import { reportHtml } from '../domain/report-html';
import { useFinance } from '../state/FinanceProvider';
import { exportReportPdf } from '../services/report-export';
import { getCategory } from '../recovered/finance';
const categoryLabel = (id: string): string => getCategory(id).label;

export function ReportsScreen() {
  const { data } = useFinance();
  const [period, setPeriod] = useState<ReportPeriod>('week');
  const [offset, setOffset] = useState(0);
  const [exporting, setExporting] = useState(false);
  const report = createReport(data?.transactions ?? [], period, offset);
  async function exportPdf() {
    if (exporting || !data) return;
    setExporting(true);
    try {
      const html = reportHtml(report, categoryLabel);
      await exportReportPdf(html);
    } catch { Alert.alert('Отчёт не экспортирован', 'Не удалось создать или открыть PDF. Попробуйте ещё раз.'); }
    finally { setExporting(false); }
  }
  if (!data) return null;
  return <SafeAreaView style={styles.safe} edges={['top']}><ScrollView contentContainerStyle={styles.content}>
    <Text style={styles.eyebrow}>ВАШ БЮДЖЕТ ЗА ПЕРИОД</Text><Text style={styles.title}>Отчёты</Text>
    <View style={styles.row}>{(['week', 'month'] as const).map(value => <Pressable key={value} accessibilityRole="button" accessibilityState={{ selected: period === value }} onPress={() => { setPeriod(value); setOffset(0); }} style={[styles.switch, period === value && styles.selected]}><Text style={period === value ? styles.white : styles.label}>{value === 'week' ? 'За неделю' : 'За месяц'}</Text></Pressable>)}</View>
    <View style={[styles.row, styles.navigation]}><Pressable accessibilityRole="button" accessibilityLabel="Предыдущий период" onPress={() => setOffset(offset - 1)} style={styles.arrow}><Text style={styles.label}>‹ Назад</Text></Pressable><Text style={styles.label}>{offset === 0 ? 'Текущий период' : 'Прошлый период'}</Text><Pressable accessibilityRole="button" accessibilityLabel="Следующий период" accessibilityState={{ disabled: offset === 0 }} disabled={offset === 0} onPress={() => setOffset(Math.min(0, offset + 1))} style={[styles.arrow, offset === 0 && styles.disabled]}><Text style={styles.label}>Вперёд ›</Text></Pressable></View>
    <Text style={styles.dates}>{reportDate(report.start)} — {reportDate(report.end)}</Text>
    <View style={styles.card}><Text style={styles.muted}>Итог периода</Text><Text style={[styles.total, { color: report.balance >= 0 ? '#18A878' : '#F05264' }]}>{reportMoney(report.balance)}</Text><Text style={styles.muted}>Разница доходов и расходов, без начального остатка</Text><View style={[styles.row, styles.summary]}><View><Text style={styles.muted}>Доходы</Text><Text style={styles.amount}>{reportMoney(report.income)}</Text></View><View><Text style={styles.muted}>Расходы</Text><Text style={styles.amount}>{reportMoney(report.expense)}</Text></View></View><Text style={styles.muted}>Операций: {report.records.length}</Text></View>
    <View style={styles.card}><Text style={styles.heading}>Расходы по категориям</Text>{report.categories.length ? report.categories.map(c => <View key={c.category} style={styles.category}><View style={styles.row}><Text style={styles.label}>{categoryLabel(c.category)}</Text><Text style={styles.label}>{reportMoney(c.amount)} · {c.percent}%</Text></View><View style={styles.track}><View style={[styles.bar, { width: `${c.percent}%` }]} /></View></View>) : <Text style={styles.muted}>За этот период расходов нет.</Text>}</View>
    {!report.records.length && <Text style={styles.muted}>За выбранный период пока нет операций. Отчёт обновится после сохранения записей.</Text>}
    <Pressable accessibilityRole="button" disabled={exporting} onPress={exportPdf} style={[styles.button, exporting && styles.disabled]}>{exporting ? <ActivityIndicator color="#fff" /> : <Text style={styles.white}>{Platform.OS === 'web' ? 'Печать / сохранить в PDF' : 'Экспорт в PDF'}</Text>}</Pressable>
    <Text style={styles.muted}>PDF содержит сводку и все операции за выбранный период. Это обычный файл без шифрования журнала. Сохраните его в нужную папку через системное меню.</Text>
  </ScrollView></SafeAreaView>;
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F7F9FD' }, content: { padding: 24, paddingBottom: 130, gap: 16, width: '100%', maxWidth: 720, alignSelf: 'center' },
  eyebrow: { color: '#647493', fontSize: 11, fontWeight: '700' }, title: { color: '#0B1E40', fontSize: 32, fontWeight: '800' },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' },
  switch: { flex: 1, padding: 14, alignItems: 'center', borderRadius: 16, backgroundColor: '#E5EEFF' }, selected: { backgroundColor: '#0D3C91' },
  label: { color: '#0B1E40', fontWeight: '600', fontSize: 13 }, white: { color: '#FFFFFF', fontWeight: '700' },
  navigation: { gap: 4 }, arrow: { paddingVertical: 12, paddingHorizontal: 4 }, disabled: { opacity: 0.4 }, dates: { color: '#0D3C91', fontSize: 14 },
  card: { backgroundColor: '#fff', borderRadius: 22, padding: 20, gap: 12, borderWidth: 1, borderColor: '#E3EAF4' }, muted: { color: '#647493', fontSize: 13, lineHeight: 20 },
  total: { fontWeight: '800', fontSize: 30 }, summary: { paddingVertical: 10 }, amount: { color: '#0B1E40', fontSize: 17, fontWeight: '700', marginTop: 6 },
  heading: { color: '#0B1E40', fontSize: 18, fontWeight: '700' }, category: { gap: 8, marginTop: 8 }, track: { height: 6, backgroundColor: '#EEF3FA', borderRadius: 3 },
  bar: { height: 6, backgroundColor: '#0D3C91', borderRadius: 3 }, button: { backgroundColor: '#0D3C91', borderRadius: 16, padding: 18, alignItems: 'center' },
});
