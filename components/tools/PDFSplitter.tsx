'use client';
import { useState } from 'react';
import { toast } from 'sonner';
import { Scissors, Download, CheckSquare, Square } from 'lucide-react';
import FileUploader from '@/components/ui/FileUploader';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { usePdfProcessor } from '@/hooks/usePdfProcessor';
import { splitToSeparatePdfs, extractPages, downloadPdf, downloadAsZip, renderThumbnail, getPdfPageCount } from '@/lib/pdf-utils';

interface PageItem {
  num: number;
  thumbnail: string;
  selected: boolean;
}

export default function PDFSplitter() {
  const [file, setFile] = useState<File | null>(null);
  const [pages, setPages] = useState<PageItem[]>([]);
  const [loadingPages, setLoadingPages] = useState(false);
  const { isLoading, error, processAsync } = usePdfProcessor();

  const handleFile = async (files: File[]) => {
    const f = files[0];
    if (!f) return;
    setFile(f);
    setLoadingPages(true);
    setPages([]);
    try {
      const ab = await f.arrayBuffer();
      const count = await getPdfPageCount(ab);
      const pageItems: PageItem[] = [];
      for (let i = 1; i <= count; i++) {
        const thumbnail = await renderThumbnail(ab, i, 0.35);
        pageItems.push({ num: i, thumbnail, selected: true });
        setPages([...pageItems]);
      }
    } catch {
      toast.error("Couldn't read this PDF. Is it valid?");
    } finally {
      setLoadingPages(false);
    }
  };

  const togglePage = (num: number) =>
    setPages((prev) => prev.map((p) => (p.num === num ? { ...p, selected: !p.selected } : p)));

  const toggleAll = (val: boolean) =>
    setPages((prev) => prev.map((p) => ({ ...p, selected: val })));

  const selectedPages = pages.filter((p) => p.selected).map((p) => p.num);

  const handleExtractSingle = async () => {
    if (!file || selectedPages.length === 0) { toast.error('Select at least one page.'); return; }
    await processAsync(async () => {
      const bytes = await extractPages(file, selectedPages);
      downloadPdf(bytes, `extracted-pages.pdf`);
      toast.success(`Extracted ${selectedPages.length} pages into one PDF!`);
    });
  };

  const handleSplitSeparate = async () => {
    if (!file || selectedPages.length === 0) { toast.error('Select at least one page.'); return; }
    await processAsync(async () => {
      const results = await splitToSeparatePdfs(file, selectedPages);
      await downloadAsZip(
        results.map((bytes, i) => ({ name: `page-${selectedPages[i]}.pdf`, data: bytes })),
        'split-pages.zip'
      );
      toast.success(`Split ${selectedPages.length} pages into separate PDFs!`);
    });
  };

  return (
    <div>
      {!file && (
        <FileUploader onFilesAdded={handleFile} label="Drop a PDF to split" subLabel="Select pages after loading" />
      )}

      {loadingPages && (
        <div className="mt-8 flex flex-col items-center gap-3 py-8">
          <LoadingSpinner size="lg" />
          <p className="text-sm text-neutral-500">Rendering page thumbnails…</p>
        </div>
      )}

      {pages.length > 0 && (
        <div>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-medium text-neutral-700">
              <span className="font-semibold">{file?.name}</span> · {pages.length} pages · {selectedPages.length} selected
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => toggleAll(true)}
                className="flex items-center gap-1 rounded-full border border-neutral-200 px-3 py-1.5 text-xs font-medium text-neutral-600 hover:bg-neutral-50 transition"
              >
                <CheckSquare className="h-3.5 w-3.5" /> All
              </button>
              <button
                onClick={() => toggleAll(false)}
                className="flex items-center gap-1 rounded-full border border-neutral-200 px-3 py-1.5 text-xs font-medium text-neutral-600 hover:bg-neutral-50 transition"
              >
                <Square className="h-3.5 w-3.5" /> None
              </button>
              <button
                onClick={() => { setFile(null); setPages([]); }}
                className="rounded-full border border-neutral-200 px-3 py-1.5 text-xs font-medium text-neutral-600 hover:bg-neutral-50 transition"
              >
                Change file
              </button>
            </div>
          </div>

          <div className="custom-scrollbar grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 max-h-[480px] overflow-y-auto pr-1">
            {pages.map((p) => (
              <button
                key={p.num}
                onClick={() => togglePage(p.num)}
                className={`group relative rounded-xl border-2 p-1 transition-all ${
                  p.selected
                    ? 'border-violet-500 bg-violet-50 shadow-sm'
                    : 'border-neutral-200 bg-white hover:border-neutral-300'
                }`}
              >
                <img
                  src={p.thumbnail}
                  alt={`Page ${p.num}`}
                  className="w-full rounded-lg object-contain aspect-[3/4]"
                />
                <div className={`mt-1 text-center text-xs font-medium ${p.selected ? 'text-violet-700' : 'text-neutral-400'}`}>
                  {p.num}
                </div>
                {p.selected && (
                  <div className="absolute top-2 right-2 flex h-5 w-5 items-center justify-center rounded-full bg-violet-500 shadow">
                    <svg viewBox="0 0 12 12" className="h-3 w-3 fill-white"><path d="M2 6l3 3 5-5" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" /></svg>
                  </div>
                )}
              </button>
            ))}
          </div>

          {error && (
            <div className="mt-4 rounded-xl bg-red-50 border border-red-100 px-4 py-3 text-sm text-red-600">{error}</div>
          )}

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={handleExtractSingle}
              disabled={isLoading || selectedPages.length === 0}
              className="btn-gradient flex flex-1 items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold text-white disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? <LoadingSpinner size="sm" text="Processing…" /> : <><Download className="h-4 w-4" /> Extract to single PDF</>}
            </button>
            <button
              onClick={handleSplitSeparate}
              disabled={isLoading || selectedPages.length === 0}
              className="btn-orange flex flex-1 items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold text-white disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? <LoadingSpinner size="sm" text="Processing…" /> : <><Scissors className="h-4 w-4" /> Split to separate PDFs (ZIP)</>}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
