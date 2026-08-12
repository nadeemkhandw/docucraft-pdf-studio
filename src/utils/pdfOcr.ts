import { createWorker } from 'tesseract.js';

export async function extractTextFromPdfOcr(fileBlob: File): Promise<string> {
  const worker = await createWorker('eng');
  
  try {
    const { data: { text } } = await worker.recognize(fileBlob);
    await worker.terminate();
    return text || 'No readable text could be extracted.';
  } catch (err: any) {
    await worker.terminate();
    throw new Error('OCR recognition failed: ' + (err.message || err));
  }
}
