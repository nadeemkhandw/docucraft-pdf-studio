import * as pdfjsLib from 'pdfjs-dist';

pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`;

export interface RenderedPageThumbnail {
  pageIndex: number;
  dataUrl: string;
}

export async function renderPdfThumbnails(fileBlob: File, maxPages = 20): Promise<RenderedPageThumbnail[]> {
  const arrayBuffer = await fileBlob.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
  const pdf = await loadingTask.promise;

  const totalPages = Math.min(pdf.numPages, maxPages);
  const thumbnails: RenderedPageThumbnail[] = [];

  for (let i = 1; i <= totalPages; i++) {
    const page = await pdf.getPage(i);
    const viewport = page.getViewport({ scale: 0.35 });

    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    canvas.height = viewport.height;
    canvas.width = viewport.width;

    if (context) {
      await page.render({
        canvasContext: context,
        viewport: viewport
      }).promise;

      thumbnails.push({
        pageIndex: i - 1,
        dataUrl: canvas.toDataURL('image/jpeg', 0.8)
      });
    }
  }

  return thumbnails;
}
