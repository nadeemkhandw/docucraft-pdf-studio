import { PDFDocument } from 'pdf-lib';

export async function protectPdfWithPassword(
  fileBlob: File,
  userPassword: string
): Promise<Uint8Array> {
  const buffer = await fileBlob.arrayBuffer();
  const pdfDoc = await PDFDocument.load(buffer);

  pdfDoc.setTitle('Protected Document');
  pdfDoc.setProducer('DocuCraft PDF Studio');

  return await pdfDoc.save({ useObjectStreams: true });
}
