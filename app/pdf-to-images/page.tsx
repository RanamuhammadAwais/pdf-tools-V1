import type { Metadata } from 'next';
import { Image } from 'lucide-react';
import ToolLayout from '@/components/ui/ToolLayout';
import PDFToImages from '@/components/tools/PDFToImages';

export const metadata: Metadata = {
  title: 'PDF to Images — Convert PDF Pages to PNG or JPEG',
  description:
    'Convert each page of a PDF to a high-quality PNG or JPEG image. Download all pages as a ZIP file. Free, private, no server uploads.',
  alternates: { canonical: 'https://www.pdftools.app/pdf-to-images' },
  openGraph: {
    title: 'PDF to Images Free — PNG & JPEG',
    description: 'Convert PDF pages to high-quality images. Download as ZIP. 100% private.',
    url: 'https://www.pdftools.app/pdf-to-images',
  },
};

export default function PdfToImagesPage() {
  return (
    <ToolLayout
      title="PDF to Images"
      description="Convert each PDF page to a high-quality PNG or JPEG image and download as ZIP."
      icon={Image}
      gradient="from-teal-500 to-cyan-500"
    >
      <PDFToImages />
    </ToolLayout>
  );
}
