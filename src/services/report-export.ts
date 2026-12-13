import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';

export async function exportReportPdf(html: string) {
  if (!await Sharing.isAvailableAsync()) throw new Error('Sharing unavailable');
  const { uri } = await Print.printToFileAsync({ html });
  await Sharing.shareAsync(uri, { mimeType: 'application/pdf', UTI: 'com.adobe.pdf', dialogTitle: 'Сохранить отчёт «Монеты»' });
}
