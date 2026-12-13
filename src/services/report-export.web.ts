export async function exportReportPdf(html: string): Promise<void> {
  // Expo Print on web prints the current page and ignores the HTML argument.
  // Use an isolated document so the PDF contains the full selected report.
  await new Promise<void>((resolve, reject) => {
    const frame = document.createElement('iframe');
    frame.style.cssText = 'position:fixed;width:0;height:0;border:0;';
    frame.title = 'Отчёт для печати';
    frame.onload = () => {
      try {
        if (!frame.contentWindow) throw new Error('Print document unavailable');
        frame.contentWindow.focus();
        frame.contentWindow.print();
        resolve();
      } catch (error) { reject(error); }
      finally { frame.remove(); }
    };
    frame.srcdoc = html;
    document.body.appendChild(frame);
  });
}
