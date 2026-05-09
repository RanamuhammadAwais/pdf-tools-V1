import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from 'sonner';
import Navbar from '@/components/ui/Navbar';
import Footer from '@/components/ui/Footer';



export const metadata: Metadata = {
  metadataBase: new URL('https://www.pdftools.app'),
  title: {
    default: 'Free PDF Tools — Merge, Split, Extract, Generate PDFs | 100% Private',
    template: '%s | PDF Tools — Free & Private',
  },
  description:
    'Free online PDF tools that work 100% in your browser. Merge, split, extract pages, generate, and convert PDFs to images — no file uploads, no server, completely private.',
  keywords: [
    'pdf tools', 'merge pdf', 'split pdf', 'extract pdf pages',
    'pdf to images', 'generate pdf', 'free pdf editor', 'online pdf tools',
    'pdf merge online', 'pdf split online', 'private pdf tools',
  ],
  authors: [{ name: 'PDF Tools' }],
  creator: 'PDF Tools',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.pdftools.app',
    siteName: 'PDF Tools',
    title: 'Free PDF Tools — 100% Private, Works in Your Browser',
    description:
      'Merge, split, extract, generate, and convert PDFs — completely free, no uploads, 100% private.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'PDF Tools — Free & Private',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free PDF Tools — 100% Private',
    description: 'Merge, split, extract, generate PDFs in your browser. No uploads. Free forever.',
    images: ['/og-image.png'],
  },
  verification: {
    google: 'YOUR_GOOGLE_VERIFICATION_CODE',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="canonical" href="https://www.pdftools.app" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'SoftwareApplication',
              name: 'PDF Tools',
              applicationCategory: 'UtilitiesApplication',
              operatingSystem: 'Web',
              offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'USD',
              },
              description:
                'Free online PDF tools — merge, split, extract, generate PDFs. 100% private, no file uploads.',
              url: 'https://www.pdftools.app',
            }),
          }}
        />
      </head>
      <body className="font-body bg-neutral-50 min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Toaster position="bottom-right" richColors />
      </body>
    </html>
  );
}
