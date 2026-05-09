import type { Metadata } from 'next';
import { FileOutput } from 'lucide-react';
import ToolLayout from '@/components/ui/ToolLayout';
import PDFExtractor from '@/components/tools/PDFExtractor';

export const metadata: Metadata = {
  title: 'Extract PDF Pages — Custom Page Range Extraction',
  description:
    'Extract specific pages from a PDF using a custom range like "1-5, 7, 10-15". Free, private, no uploads — works entirely in your browser.',
  alternates: { canonical: 'https://www.pdftools.app/extract-pdf' },
  openGraph: {
    title: 'Extract PDF Pages Free — Custom Range',
    description: 'Enter a page range and extract those pages into a new PDF. Private & free.',
    url: 'https://www.pdftools.app/extract-pdf',
  },
};

export default function ExtractPdfPage() {
  return (
    <ToolLayout
      title="Extract Pages"
      description="Enter a page range like &quot;1-5, 7, 10-12&quot; and extract those pages into a new PDF."
      icon={FileOutput}
      gradient="from-orange-500 to-amber-500"
    >
      <PDFExtractor />
    </ToolLayout>
  );
}
