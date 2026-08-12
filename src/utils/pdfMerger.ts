import { PDFDocument } from 'pdf-lib';

export async function mergePdfFiles(fileBlobs: File[]): Promise<Uint8Array> {
  const mergedPdf = await PDFDocument.create();

  for (const fileBlob of fileBlobs) {
    const arrayBuffer = await fileBlob.arrayBuffer();
    const pdfDoc = await PDFDocument.load(arrayBuffer);
    const copiedPages = await mergedPdf.copyPages(pdfDoc, pdfDoc.getPageIndices());
    copiedPages.forEach((page) => mergedPdf.addPage(page));
  }

  return await mergedPdf.save({ useObjectStreams: true });
}

export async function mergePagesByOrder(
  pageItems: Array<{ fileBlob: File; originalPageIndex: number; rotation: number }>
): Promise<Uint8Array> {
  const mergedPdf = await PDFDocument.create();
  const loadedPdfCache = new Map<File, PDFDocument>();

  for (const item of pageItems) {
    let pdfDoc = loadedPdfCache.get(item.fileBlob);
    if (!pdfDoc) {
      const buffer = await item.fileBlob.arrayBuffer();
      pdfDoc = await PDFDocument.load(buffer);
      loadedPdfCache.set(item.fileBlob, pdfDoc);
    }

    const [copiedPage] = await mergedPdf.copyPages(pdfDoc, [item.originalPageIndex]);
    if (item.rotation) {
      const currentRotation = copiedPage.getRotation().angle;
      copiedPage.setRotation((currentRotation + item.rotation) % 360 as any);
    }
    mergedPdf.addPage(copiedPage);
  }

  return await mergedPdf.save({ useObjectStreams: true });
}
