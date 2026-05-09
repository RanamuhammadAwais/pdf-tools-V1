import type { Metadata } from 'next';
import { Scissors } from 'lucide-react';
import ToolLayout from '@/components/ui/ToolLayout';
import PDFSplitter from '@/components/tools/PDFSplitter';

export const metadata: Metadata = {
  title: 'Split PDF — Extract Pages as Separate Files',
  description:
    'Split a PDF into individual pages or extract selected pages as separate PDF files. Download as ZIP. 100% private, no server uploads.',
  alternates: { canonical: 'https://www.pdftools.app/split-pdf' },
  openGraph: {
    title: 'Split PDF Free — 100% Private',
    description: 'Break a PDF into individual pages. Select pages visually, download as ZIP.',
    url: 'https://www.pdftools.app/split-pdf',
  },
};

export default function SplitPdfPage() {
  return (
    <ToolLayout
      title="Split PDF"
      description="Select pages visually and split them into separate files or a combined PDF."
      icon={Scissors}
      gradient="from-fuchsia-500 to-pink-600"
    >
      <PDFSplitter />
    </ToolLayout>
  );
}
