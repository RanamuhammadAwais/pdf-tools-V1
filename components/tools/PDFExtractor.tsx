'use client';
import { useState } from 'react';
import { toast } from 'sonner';
import { FileOutput, Download } from 'lucide-react';
import FileUploader from '@/components/ui/FileUploader';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { usePdfProcessor } from '@/hooks/usePdfProcessor';
import { extractPages, downloadPdf, parsePageRange, getPdfPageCount, renderThumbnail } from '@/lib/pdf-utils';

export default function PDFExtractor() {
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [thumbnail, setThumbnail] = useState('');
  const [rangeInput, setRangeInput] = useState('');
  const { isLoading, error, processAsync } = usePdfProcessor();

  const handleFile = async (files: File[]) => {
    const f = files[0];
    if (!f) return;
    setFile(f);
    try {
      const ab = await f.arrayBuffer();
      const count = await getPdfPageCount(ab);
      setPageCount(count);
      const thumb = await renderThumbnail(ab, 1, 0.5);
      setThumbnail(thumb);
    } catch {
      toast.error("Couldn't read this PDF.");
    }
  };

  const parsedPages = rangeInput ? parsePageRange(rangeInput, pageCount) : [];
  const isRangeValid = rangeInput.trim() === '' || parsedPages.length > 0;

  const handleExtract = async () => {
    if (!file) { toast.error('Please upload a PDF first.'); return; }
    if (parsedPages.length === 0) { toast.error('Enter a valid page range.'); return; }
    await processAsync(async () => {
      const bytes = await extractPages(file, parsedPages);
      downloadPdf(bytes, `extracted-pages.pdf`);
      toast.success(`Extracted ${parsedPages.length} pages!`);
    });
  };

  return (
    <div>
      {!file ? (
        <FileUploader onFilesAdded={handleFile} label="Drop a PDF to extract pages from" />
      ) : (
        <div>
          {/* File info */}
          <div className="mb-6 flex items-center gap-4 rounded-xl bg-violet-50 border border-violet-100 p-4">
            {thumbnail && (
              <img src={thumbnail} alt="PDF preview" className="h-20 w-14 rounded-lg border border-neutral-200 object-cover shadow-sm" />
            )}
            <div className="flex-1 min-w-0">
              <p className="truncate font-semibold text-neutral-800">{file.name}</p>
              <p className="text-sm text-neutral-500">{pageCount} pages total</p>
              <button
                onClick={() => { setFile(null); setPageCount(0); setThumbnail(''); setRangeInput(''); }}
                className="mt-1 text-xs text-violet-600 hover:text-violet-800 transition"
              >
                Change file
              </button>
            </div>
          </div>

          {/* Range input */}
          <div className="mb-2">
            <label className="mb-1.5 block text-sm font-semibold text-neutral-700">
              Page range to extract
            </label>
            <input
              type="text"
              value={rangeInput}
              onChange={(e) => setRangeInput(e.target.value)}
              placeholder={`e.g. 1-3, 5, 8-10 (total: ${pageCount})`}
              className={`w-full rounded-xl border px-4 py-3 text-sm font-mono outline-none transition focus:ring-2 focus:ring-violet-400 ${
                !isRangeValid ? 'border-red-300 bg-red-50' : 'border-neutral-200 bg-neutral-50 focus:border-violet-300'
              }`}
            />
            <p className="mt-1.5 text-xs text-neutral-400">
              Format: <code className="bg-neutral-100 px-1 rounded">1-5, 7, 9-12</code> — pages 1 to {pageCount}
            </p>
          </div>

          {parsedPages.length > 0 && (
            <div className="mt-3 rounded-xl bg-green-50 border border-green-100 px-4 py-3 text-sm text-green-700">
              Will extract <strong>{parsedPages.length} page{parsedPages.length !== 1 ? 's' : ''}</strong>: {parsedPages.join(', ')}
            </div>
          )}

          {error && (
            <div className="mt-3 rounded-xl bg-red-50 border border-red-100 px-4 py-3 text-sm text-red-600">{error}</div>
          )}

          <button
            onClick={handleExtract}
            disabled={isLoading || parsedPages.length === 0}
            className="btn-gradient mt-6 flex w-full items-center justify-center gap-2 rounded-full py-4 text-base font-semibold text-white disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <LoadingSpinner size="sm" text="Extracting…" />
            ) : (
              <>
                <FileOutput className="h-5 w-5" />
                Extract {parsedPages.length > 0 ? `${parsedPages.length} pages` : 'pages'}
                <Download className="h-5 w-5 ml-1" />
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
