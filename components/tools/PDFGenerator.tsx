'use client';
import { useRef, useState } from 'react';
import { toast } from 'sonner';
import { FileText, Download, Bold, Italic, List } from 'lucide-react';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { usePdfProcessor } from '@/hooks/usePdfProcessor';
import { generatePdfFromHtml, downloadBlob } from '@/lib/pdf-utils';

const SAMPLE_CONTENT = `<h1>Sample Document</h1>
<h2>Introduction</h2>
<p>This is a sample document created using <strong>PDF Tools</strong>. You can edit this content directly and generate a PDF instantly — all processing happens in your browser.</p>
<h2>Key Features</h2>
<ul>
  <li>100% client-side processing</li>
  <li>No file uploads to any server</li>
  <li>Works offline once loaded</li>
  <li>Unlimited file sizes</li>
</ul>
<h2>Conclusion</h2>
<p>Replace this text with your own content. Use the toolbar to add <strong>bold</strong>, <em>italic</em>, headings, and lists. Then click <strong>Generate PDF</strong> to download your document.</p>`;

export default function PDFGenerator() {
  const contentRef = useRef<HTMLDivElement>(null);
  const [orientation, setOrientation] = useState<'portrait' | 'landscape'>('portrait');
  const [format, setFormat] = useState<'a4' | 'letter' | 'legal'>('a4');
  const { isLoading, error, processAsync } = usePdfProcessor();

  const exec = (cmd: string, val?: string) => document.execCommand(cmd, false, val);

  const insertSample = () => {
    if (contentRef.current) {
      contentRef.current.innerHTML = SAMPLE_CONTENT;
    }
  };

  const handleGenerate = async () => {
    if (!contentRef.current || contentRef.current.innerHTML.trim() === '' || contentRef.current.innerText.trim() === '') {
      toast.error('Add some content before generating.');
      return;
    }
    await processAsync(async () => {
      const blob = await generatePdfFromHtml(contentRef.current!, { orientation, format });
      downloadBlob(blob, 'generated.pdf');
      toast.success('PDF generated and downloaded!');
    });
  };

  return (
    <div>
      {/* Toolbar */}
      <div className="mb-3 flex flex-wrap items-center gap-2 rounded-xl border border-neutral-200 bg-neutral-50 p-2">
        <div className="flex items-center gap-1">
          <ToolbarBtn onClick={() => exec('bold')} title="Bold"><Bold className="h-4 w-4" /></ToolbarBtn>
          <ToolbarBtn onClick={() => exec('italic')} title="Italic"><Italic className="h-4 w-4" /></ToolbarBtn>
          <ToolbarBtn onClick={() => exec('insertUnorderedList')} title="Bullet list"><List className="h-4 w-4" /></ToolbarBtn>
          <ToolbarBtn onClick={() => exec('insertOrderedList')} title="Numbered list">
            <span className="text-xs font-bold">1.</span>
          </ToolbarBtn>
        </div>
        <div className="h-5 w-px bg-neutral-200" />
        <div className="flex items-center gap-1">
          <ToolbarBtn onClick={() => exec('formatBlock', 'h1')} title="Heading 1"><span className="text-xs font-bold">H1</span></ToolbarBtn>
          <ToolbarBtn onClick={() => exec('formatBlock', 'h2')} title="Heading 2"><span className="text-xs font-bold">H2</span></ToolbarBtn>
          <ToolbarBtn onClick={() => exec('formatBlock', 'p')} title="Paragraph"><span className="text-xs font-bold">¶</span></ToolbarBtn>
        </div>
        <div className="h-5 w-px bg-neutral-200" />
        <button
          onClick={insertSample}
          className="rounded-lg border border-violet-200 bg-violet-50 px-3 py-1.5 text-xs font-medium text-violet-700 hover:bg-violet-100 transition"
        >
          Insert sample
        </button>
      </div>

      {/* Editable area */}
      <div
        ref={contentRef}
        contentEditable
        suppressContentEditableWarning
        className="custom-scrollbar min-h-[320px] max-h-[480px] overflow-y-auto rounded-xl border border-neutral-200 bg-white p-6 text-sm text-neutral-800 outline-none focus:ring-2 focus:ring-violet-300 prose prose-sm max-w-none"
        style={{ fontFamily: 'Georgia, serif', lineHeight: '1.8' }}
        data-placeholder="Start typing your content here…"
      />

      {/* Options */}
      <div className="mt-5 grid grid-cols-2 gap-4">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-neutral-500">Orientation</label>
          <div className="flex gap-2">
            {(['portrait', 'landscape'] as const).map((o) => (
              <button
                key={o}
                onClick={() => setOrientation(o)}
                className={`flex-1 rounded-xl border py-2.5 text-sm font-medium transition capitalize ${
                  orientation === o
                    ? 'border-violet-500 bg-violet-50 text-violet-700'
                    : 'border-neutral-200 text-neutral-600 hover:border-violet-200'
                }`}
              >
                {o}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-neutral-500">Page Size</label>
          <div className="flex gap-2">
            {(['a4', 'letter', 'legal'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFormat(f)}
                className={`flex-1 rounded-xl border py-2.5 text-sm font-medium transition uppercase ${
                  format === f
                    ? 'border-orange-500 bg-orange-50 text-orange-700'
                    : 'border-neutral-200 text-neutral-600 hover:border-orange-200'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      {error && (
        <div className="mt-4 rounded-xl bg-red-50 border border-red-100 px-4 py-3 text-sm text-red-600">{error}</div>
      )}

      <button
        onClick={handleGenerate}
        disabled={isLoading}
        className="btn-gradient mt-6 flex w-full items-center justify-center gap-2 rounded-full py-4 text-base font-semibold text-white disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <LoadingSpinner size="sm" text="Generating PDF…" />
        ) : (
          <>
            <FileText className="h-5 w-5" />
            Generate PDF
            <Download className="h-5 w-5 ml-1" />
          </>
        )}
      </button>
    </div>
  );
}

function ToolbarBtn({ onClick, title, children }: { onClick: () => void; title: string; children: React.ReactNode }) {
  return (
    <button
      onMouseDown={(e) => { e.preventDefault(); onClick(); }}
      title={title}
      className="flex h-8 w-8 items-center justify-center rounded-lg text-neutral-600 hover:bg-white hover:shadow-sm transition"
    >
      {children}
    </button>
  );
}
