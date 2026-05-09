import type { Metadata } from 'next';
import { FileText } from 'lucide-react';
import ToolLayout from '@/components/ui/ToolLayout';
import PDFGenerator from '@/components/tools/PDFGenerator';

export const metadata: Metadata = {
  title: 'Generate PDF — Create PDF from Rich Text',
  description:
    'Create a PDF from formatted text content. Add headings, bold, italic, and lists. Choose A4, Letter, or Legal. 100% private.',
  alternates: { canonical: 'https://www.pdftools.app/generate-pdf' },
  openGraph: {
    title: 'Generate PDF Free — From Rich Text',
    description: 'Type your content, format it, and download as PDF instantly. Private & free.',
    url: 'https://www.pdftools.app/generate-pdf',
  },
};

export default function GeneratePdfPage() {
  return (
    <ToolLayout
      title="Generate PDF"
      description="Write content with rich formatting and download it as a PDF. Supports A4, Letter, and Legal sizes."
      icon={FileText}
      gradient="from-rose-500 to-red-500"
    >
      <PDFGenerator />
    </ToolLayout>
  );
}
