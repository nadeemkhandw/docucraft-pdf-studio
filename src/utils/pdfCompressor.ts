import { PDFDocument } from 'pdf-lib';

export async function compressPdfFile(fileBlob: File): Promise<{ bytes: Uint8Array; originalSize: number; newSize: number }> {
  const originalSize = fileBlob.size;
  const buffer = await fileBlob.arrayBuffer();
  const pdfDoc = await PDFDocument.load(buffer, { ignoreEncryption: true });

  const bytes = await pdfDoc.save({
    useObjectStreams: true,
    addDefaultPage: false
  });

  return {
    bytes,
    originalSize,
    newSize: bytes.byteLength
  };
}
