import { PDFDocument, rgb, degrees } from 'pdf-lib';

export interface WatermarkOptions {
  text: string;
  fontSize?: number;
  opacity?: number;
  rotationAngle?: number;
}

export async function addWatermarkToPdf(
  fileBlob: File,
  options: WatermarkOptions
): Promise<Uint8Array> {
  const buffer = await fileBlob.arrayBuffer();
  const pdfDoc = await PDFDocument.load(buffer);

  const {
    text = 'CONFIDENTIAL',
    fontSize = 50,
    opacity = 0.3,
    rotationAngle = 45
  } = options;

  const pages = pdfDoc.getPages();

  for (const page of pages) {
    const { width, height } = page.getSize();
    page.drawText(text, {
      x: width / 4,
      y: height / 2,
      size: fontSize,
      color: rgb(0.9, 0.2, 0.2),
      opacity: opacity,
      rotate: degrees(rotationAngle)
    });
  }

  return await pdfDoc.save({ useObjectStreams: true });
}
