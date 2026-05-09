import type { Metadata } from 'next';
import { Merge } from 'lucide-react';
import ToolLayout from '@/components/ui/ToolLayout';
import PDFMerger from '@/components/tools/PDFMerger';

export const metadata: Metadata = {
  title: 'Merge PDF — Combine Multiple PDFs into One',
  description:
    'Free online tool to merge multiple PDF files into one. Drag, drop, and reorder files. 100% private — no uploads. Works in your browser.',
  alternates: { canonical: 'https://www.pdftools.app/merge-pdf' },
  openGraph: {
    title: 'Merge PDF Free — 100% Private',
    description: 'Combine multiple PDF files into one. Reorder pages, no uploads, free forever.',
    url: 'https://www.pdftools.app/merge-pdf',
  },
};

export default function MergePdfPage() {
  return (
    <ToolLayout
      title="Merge PDFs"
      description="Combine multiple PDF files into one seamless document. Drag to reorder."
      icon={Merge}
      gradient="from-violet-500 to-purple-600"
    >
      <PDFMerger />
    </ToolLayout>
  );
}
