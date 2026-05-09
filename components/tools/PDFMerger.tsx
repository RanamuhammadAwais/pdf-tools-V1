'use client';
import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { Merge, ArrowUp, ArrowDown, Download, Trash2 } from 'lucide-react';
import FileUploader from '@/components/ui/FileUploader';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { usePdfProcessor } from '@/hooks/usePdfProcessor';
import { mergePdfs, downloadPdf, getPdfPageCount, renderThumbnail } from '@/lib/pdf-utils';

interface PdfItem {
  file: File;
  pageCount: number;
  thumbnail: string;
}

export default function PDFMerger() {
  const [items, setItems] = useState<PdfItem[]>([]);
  const { isLoading, error, processAsync } = usePdfProcessor();

  const addFiles = async (newFiles: File[]) => {
    for (const file of newFiles) {
      try {
        const ab = await file.arrayBuffer();
        const pageCount = await getPdfPageCount(ab);
        const thumbnail = await renderThumbnail(ab, 1, 0.4);
        setItems((prev) => [...prev, { file, pageCount, thumbnail }]);
      } catch {
        toast.error(`Could not load ${file.name}. Is it a valid PDF?`);
      }
    }
  };

  const remove = (index: number) => setItems((prev) => prev.filter((_, i) => i !== index));

  const move = (index: number, dir: -1 | 1) => {
    setItems((prev) => {
      const next = [...prev];
      const swap = index + dir;
      if (swap < 0 || swap >= next.length) return prev;
      [next[index], next[swap]] = [next[swap], next[index]];
      return next;
    });
  };

  const handleMerge = async () => {
    if (items.length < 2) {
      toast.error('Add at least 2 PDF files to merge.');
      return;
    }
    await processAsync(async () => {
      const bytes = await mergePdfs(items.map((i) => i.file));
      downloadPdf(bytes, 'merged.pdf');
      toast.success(`Merged ${items.length} PDFs successfully!`);
    });
  };

  const totalPages = items.reduce((s, i) => s + i.pageCount, 0);

  return (
    <div>
      <FileUploader
        onFilesAdded={addFiles}
        multiple
        label="Drop PDF files here"
        subLabel="Add multiple PDFs to merge — drag to reorder below"
      />

      {items.length > 0 && (
        <div className="mt-6">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm font-medium text-neutral-700">
              {items.length} file{items.length !== 1 ? 's' : ''} · {totalPages} total pages
            </p>
            <button
              onClick={() => setItems([])}
              className="flex items-center gap-1.5 text-xs text-red-500 hover:text-red-700 transition-colors"
            >
              <Trash2 className="h-3.5 w-3.5" /> Clear all
            </button>
          </div>

          <div className="space-y-2">
            {items.map((item, i) => (
              <div
                key={`${item.file.name}-${i}`}
                className="flex items-center gap-3 rounded-xl border border-neutral-100 bg-neutral-50 p-3"
              >
                {/* Thumbnail */}
                {item.thumbnail && (
                  <img
                    src={item.thumbnail}
                    alt={`${item.file.name} preview`}
                    className="h-14 w-10 shrink-0 rounded border border-neutral-200 object-cover shadow-sm"
                  />
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-neutral-800">{item.file.name}</p>
                  <p className="text-xs text-neutral-400">{item.pageCount} page{item.pageCount !== 1 ? 's' : ''}</p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => move(i, -1)}
                    disabled={i === 0}
                    className="rounded-lg p-1.5 text-neutral-400 hover:bg-white hover:text-neutral-700 disabled:opacity-30 transition"
                    aria-label="Move up"
                  >
                    <ArrowUp className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => move(i, 1)}
                    disabled={i === items.length - 1}
                    className="rounded-lg p-1.5 text-neutral-400 hover:bg-white hover:text-neutral-700 disabled:opacity-30 transition"
                    aria-label="Move down"
                  >
                    <ArrowDown className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => remove(i)}
                    className="rounded-lg p-1.5 text-neutral-400 hover:bg-red-50 hover:text-red-500 transition"
                    aria-label="Remove"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {error && (
            <div className="mt-4 rounded-xl bg-red-50 border border-red-100 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}

          <button
            onClick={handleMerge}
            disabled={isLoading || items.length < 2}
            className="btn-gradient mt-6 flex w-full items-center justify-center gap-2 rounded-full py-4 text-base font-semibold text-white disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <LoadingSpinner size="sm" text="Merging PDFs…" />
            ) : (
              <>
                <Merge className="h-5 w-5" />
                Merge {items.length} PDFs
                <Download className="h-5 w-5 ml-1" />
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
