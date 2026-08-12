import jsPDF from 'jspdf';

export async function convertImagesToPdf(imageFiles: File[]): Promise<Uint8Array> {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });

  for (let i = 0; i < imageFiles.length; i++) {
    const file = imageFiles[i];
    const dataUrl = await fileToDataUrl(file);

    if (i > 0) doc.addPage();
    doc.addImage(dataUrl, 'JPEG', 40, 40, 515, 750);
  }

  const arrayBuffer = doc.output('arraybuffer');
  return new Uint8Array(arrayBuffer);
}

export async function convertMarkdownToPdf(markdownText: string): Promise<Uint8Array> {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  
  const lines = markdownText.split('\n');
  let y = 50;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text('Document Notes', 40, y);
  y += 30;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);

  lines.forEach((line) => {
    if (y > 780) {
      doc.addPage();
      y = 50;
    }
    doc.text(line, 40, y);
    y += 18;
  });

  const arrayBuffer = doc.output('arraybuffer');
  return new Uint8Array(arrayBuffer);
}

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
