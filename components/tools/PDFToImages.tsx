'use client';
import { useState } from 'react';
import { toast } from 'sonner';
import { Image, Download } from 'lucide-react';
import FileUploader from '@/components/ui/FileUploader';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { usePdfProcessor } from '@/hooks/usePdfProcessor';
import { convertPdfToImages, downloadAsZip, parsePageRange, getPdfPageCount } from '@/lib/pdf-utils';

export default function PDFToImages() {
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [format, setFormat] = useState<'png' | 'jpeg'>('png');
  const [quality, setQuality] = useState(90);
  const [pageMode, setPageMode] = useState<'all' | 'range'>('all');
  const [rangeInput, setRangeInput] = useState('');
  const [previews, setPreviews] = useState<string[]>([]);
  const { isLoading, error, processAsync, setProgress } = usePdfProcessor();

  const handleFile = async (files: File[]) => {
    const f = files[0];
    if (!f) return;
    setFile(f);
    setPreviews([]);
    try {
      const ab = await f.arrayBuffer();
      const count = await getPdfPageCount(ab);
      setPageCount(count);
    } catch {
      toast.error("Couldn't read this PDF.");
    }
  };

  const handleConvert = async () => {
    if (!file) { toast.error('Upload a PDF first.'); return; }
    const pagesToConvert =
      pageMode === 'all'
        ? undefined
        : parsePageRange(rangeInput, pageCount);
    if (pageMode === 'range' && (!pagesToConvert || pagesToConvert.length === 0)) {
      toast.error('Enter a valid page range.');
      return;
    }

    await processAsync(async () => {
      const images = await convertPdfToImages(file, { format, quality, pages: pagesToConvert });
      setPreviews(images);

      const ext = format === 'jpeg' ? 'jpg' : 'png';
      const base = file.name.replace(/\.pdf$/i, '');
      const pageNums = pagesToConvert ?? Array.from({ length: pageCount }, (_, i) => i + 1);
      await downloadAsZip(
        images.map((img, i) => ({ name: `${base}-page-${pageNums[i]}.${ext}`, data: img })),
        `${base}-images.zip`
      );
      toast.success(`Converted ${images.length} page${images.length !== 1 ? 's' : ''} to images!`);
    });
  };

  return (
    <div>
      {!file ? (
        <FileUploader onFilesAdded={handleFile} label="Drop a PDF to convert to images" />
      ) : (
        <div>
          {/* File info */}
          <div className="mb-5 flex items-center justify-between rounded-xl bg-teal-50 border border-teal-100 px-4 py-3">
            <div>
              <p className="font-semibold text-neutral-800">{file.name}</p>
              <p className="text-sm text-neutral-500">{pageCount} pages</p>
            </div>
            <button onClick={() => { setFile(null); setPreviews([]); }} className="text-xs text-teal-700 hover:text-teal-900 transition">
              Change file
            </button>
          </div>

          {/* Options */}
          <div className="space-y-5">
            {/* Format */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-neutral-700">Output Format</label>
              <div className="flex gap-3">
                {(['png', 'jpeg'] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setFormat(f)}
                    className={`flex-1 rounded-xl border py-2.5 text-sm font-medium uppercase transition ${
                      format === f
                        ? 'border-teal-500 bg-teal-50 text-teal-700'
                        : 'border-neutral-200 text-neutral-600 hover:border-teal-200'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {/* Quality */}
            {format === 'jpeg' && (
              <div>
                <label className="mb-2 flex items-center justify-between text-sm font-semibold text-neutral-700">
                  JPEG Quality
                  <span className="font-mono text-teal-600">{quality}%</span>
                </label>
                <input
                  type="range"
                  min={10}
                  max={100}
                  step={5}
                  value={quality}
                  onChange={(e) => setQuality(Number(e.target.value))}
                  className="w-full accent-teal-500"
                />
              </div>
            )}

            {/* Page selection */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-neutral-700">Pages to Convert</label>
              <div className="flex gap-3 mb-3">
                {(['all', 'range'] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => setPageMode(m)}
                    className={`flex-1 rounded-xl border py-2.5 text-sm font-medium capitalize transition ${
                      pageMode === m
                        ? 'border-teal-500 bg-teal-50 text-teal-700'
                        : 'border-neutral-200 text-neutral-600 hover:border-teal-200'
                    }`}
                  >
                    {m === 'all' ? 'All Pages' : 'Custom Range'}
                  </button>
                ))}
              </div>
              {pageMode === 'range' && (
                <input
                  type="text"
                  value={rangeInput}
                  onChange={(e) => setRangeInput(e.target.value)}
                  placeholder={`e.g. 1-5, 8 (total: ${pageCount})`}
                  className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 font-mono text-sm outline-none focus:border-teal-300 focus:ring-2 focus:ring-teal-200"
                />
              )}
            </div>
          </div>

          {error && (
            <div className="mt-4 rounded-xl bg-red-50 border border-red-100 px-4 py-3 text-sm text-red-600">{error}</div>
          )}

          <button
            onClick={handleConvert}
            disabled={isLoading}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-teal-500 to-cyan-500 py-4 text-base font-semibold text-white shadow transition hover:from-teal-600 hover:to-cyan-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <LoadingSpinner size="sm" text="Converting…" />
            ) : (
              <>
                <Image className="h-5 w-5" />
                Convert to Images (ZIP)
                <Download className="h-5 w-5 ml-1" />
              </>
            )}
          </button>

          {/* Previews */}
          {previews.length > 0 && (
            <div className="mt-6">
              <p className="mb-3 text-sm font-semibold text-neutral-700">{previews.length} images converted:</p>
              <div className="custom-scrollbar grid grid-cols-3 gap-3 sm:grid-cols-4 max-h-72 overflow-y-auto pr-1">
                {previews.map((src, i) => (
                  <div key={i} className="rounded-lg overflow-hidden border border-neutral-100 shadow-sm">
                    <img src={src} alt={`Page ${i + 1}`} className="w-full object-contain" />
                    <p className="py-1 text-center text-xs text-neutral-400">p.{i + 1}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
