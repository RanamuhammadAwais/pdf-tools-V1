// All PDF processing is 100% client-side — no server uploads.

export async function loadPdfLib() {
  const { PDFDocument } = await import('pdf-lib');
  return PDFDocument;
}

export async function getPdfjs() {
  const pdfjs = await import('pdfjs-dist');
  // Use local worker built into pdfjs-dist package
  pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;
  return pdfjs;
}

/** Get page count from an ArrayBuffer using pdf-lib */
export async function getPdfPageCount(arrayBuffer: ArrayBuffer): Promise<number> {
  const PDFDocument = await loadPdfLib();
  const doc = await PDFDocument.load(arrayBuffer, { ignoreEncryption: true });
  return doc.getPageCount();
}

/** Render a specific PDF page to a data URL (for thumbnails) */
export async function renderThumbnail(
  arrayBuffer: ArrayBuffer,
  pageNum: number = 1,
  scale: number = 0.4
): Promise<string> {
  const pdfjs = await getPdfjs();
  const pdf = await pdfjs.getDocument({ data: new Uint8Array(arrayBuffer) }).promise;
  const page = await pdf.getPage(pageNum);
  const viewport = page.getViewport({ scale });

  const canvas = document.createElement('canvas');
  canvas.width = viewport.width;
  canvas.height = viewport.height;
  const ctx = canvas.getContext('2d')!;

  await page.render({ canvasContext: ctx as unknown as CanvasRenderingContext2D, viewport }).promise;
  return canvas.toDataURL('image/jpeg', 0.8);
}

/** Merge multiple PDF files into one */
export async function mergePdfs(files: File[]): Promise<Uint8Array> {
  const PDFDocument = await loadPdfLib();
  const merged = await PDFDocument.create();

  for (const file of files) {
    const arrayBuffer = await file.arrayBuffer();
    const doc = await PDFDocument.load(arrayBuffer, { ignoreEncryption: true });
    const pages = await merged.copyPages(doc, doc.getPageIndices());
    pages.forEach((p) => merged.addPage(p));
  }

  return merged.save();
}

/** Extract specific pages from a PDF (1-indexed) */
export async function extractPages(file: File, pages: number[]): Promise<Uint8Array> {
  const PDFDocument = await loadPdfLib();
  const arrayBuffer = await file.arrayBuffer();
  const src = await PDFDocument.load(arrayBuffer, { ignoreEncryption: true });
  const dest = await PDFDocument.create();
  const zeroIndexed = pages.map((p) => p - 1);
  const copied = await dest.copyPages(src, zeroIndexed);
  copied.forEach((p) => dest.addPage(p));
  return dest.save();
}

/** Split a PDF into individual pages */
export async function splitToSeparatePdfs(file: File, selectedPages: number[]): Promise<Uint8Array[]> {
  const PDFDocument = await loadPdfLib();
  const arrayBuffer = await file.arrayBuffer();
  const src = await PDFDocument.load(arrayBuffer, { ignoreEncryption: true });
  const results: Uint8Array[] = [];

  for (const pageNum of selectedPages) {
    const dest = await PDFDocument.create();
    const [copied] = await dest.copyPages(src, [pageNum - 1]);
    dest.addPage(copied);
    results.push(await dest.save());
  }

  return results;
}

/** Parse a range string like "1-3,5,8-10" into an array of page numbers */
export function parsePageRange(rangeString: string, totalPages: number): number[] {
  const pages = new Set<number>();
  const parts = rangeString.split(',').map((s) => s.trim()).filter(Boolean);

  for (const part of parts) {
    if (part.includes('-')) {
      const [start, end] = part.split('-').map((n) => parseInt(n.trim(), 10));
      if (!isNaN(start) && !isNaN(end)) {
        for (let i = start; i <= Math.min(end, totalPages); i++) {
          if (i >= 1) pages.add(i);
        }
      }
    } else {
      const n = parseInt(part, 10);
      if (!isNaN(n) && n >= 1 && n <= totalPages) pages.add(n);
    }
  }

  return Array.from(pages).sort((a, b) => a - b);
}

/** Convert PDF pages to images */
export async function convertPdfToImages(
  file: File,
  options: { format: 'png' | 'jpeg'; quality?: number; pages?: number[] }
): Promise<string[]> {
  const pdfjs = await getPdfjs();
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjs.getDocument({ data: new Uint8Array(arrayBuffer) }).promise;
  const totalPages = pdf.numPages;
  const pagesToConvert = options.pages ?? Array.from({ length: totalPages }, (_, i) => i + 1);
  const results: string[] = [];

  for (const pageNum of pagesToConvert) {
    if (pageNum < 1 || pageNum > totalPages) continue;
    const page = await pdf.getPage(pageNum);
    const viewport = page.getViewport({ scale: 2 });
    const canvas = document.createElement('canvas');
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    const ctx = canvas.getContext('2d')!;
    await page.render({ canvasContext: ctx as unknown as CanvasRenderingContext2D, viewport }).promise;
    const mime = options.format === 'jpeg' ? 'image/jpeg' : 'image/png';
    const quality = options.format === 'jpeg' ? (options.quality ?? 90) / 100 : undefined;
    results.push(canvas.toDataURL(mime, quality));
  }

  return results;
}

/** Generate PDF from HTML element */
export async function generatePdfFromHtml(
  element: HTMLElement,
  options: { orientation: 'portrait' | 'landscape'; format: 'a4' | 'letter' | 'legal' }
): Promise<Blob> {
  const [html2canvasModule, jsPDFModule] = await Promise.all([
    import('html2canvas'),
    import('jspdf'),
  ]);

  const html2canvas = html2canvasModule.default;
  const { jsPDF } = jsPDFModule;

  const canvas = await html2canvas(element, {
    scale: 2,
    backgroundColor: '#ffffff',
    useCORS: true,
    logging: false,
  });

  const imgData = canvas.toDataURL('image/png');
  const pdf = new jsPDF({ orientation: options.orientation, unit: 'mm', format: options.format });
  const imgProps = pdf.getImageProperties(imgData);
  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

  // Handle multi-page output
  const pageHeight = pdf.internal.pageSize.getHeight();
  if (pdfHeight <= pageHeight) {
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
  } else {
    let remainingHeight = pdfHeight;
    let position = 0;
    while (remainingHeight > 0) {
      pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, pdfHeight);
      remainingHeight -= pageHeight;
      position -= pageHeight;
      if (remainingHeight > 0) pdf.addPage();
    }
  }

  return pdf.output('blob');
}

/** Trigger a file download */
export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

/** Download bytes as PDF */
export function downloadPdf(bytes: Uint8Array, filename: string) {
  downloadBlob(new Blob([bytes], { type: 'application/pdf' }), filename);
}

/** Download multiple files as ZIP */
export async function downloadAsZip(
  items: { name: string; data: Uint8Array | string }[],
  zipName: string
) {
  const JSZip = (await import('jszip')).default;
  const zip = new JSZip();
  for (const item of items) {
    if (typeof item.data === 'string') {
      // base64 data URL
      const base64 = item.data.split(',')[1];
      zip.file(item.name, base64, { base64: true });
    } else {
      zip.file(item.name, item.data);
    }
  }
  const blob = await zip.generateAsync({ type: 'blob' });
  downloadBlob(blob, zipName);
}
