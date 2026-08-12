import { PDFDocument } from 'pdf-lib';

export async function extractPdfPageRange(
  fileBlob: File,
  startPage: number,
  endPage: number
): Promise<Uint8Array> {
  const buffer = await fileBlob.arrayBuffer();
  const pdfDoc = await PDFDocument.load(buffer);
  const totalPages = pdfDoc.getPageCount();

  const start = Math.max(1, startPage);
  const end = Math.min(totalPages, endPage);

  const newPdf = await PDFDocument.create();
  const pageIndices: number[] = [];

  for (let i = start - 1; i < end; i++) {
    pageIndices.push(i);
  }

  const copiedPages = await newPdf.copyPages(pdfDoc, pageIndices);
  copiedPages.forEach((page) => newPdf.addPage(page));

  return await newPdf.save({ useObjectStreams: true });
}
