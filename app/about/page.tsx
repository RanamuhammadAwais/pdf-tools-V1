import type { Metadata } from 'next';
import { Shield, Zap, Code2, Heart } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About PDF Tools — Free, Private, Browser-Based PDF Processing',
  description:
    'Learn how PDF Tools works. All PDF processing happens in your browser using WebAssembly — your files never leave your device.',
  alternates: { canonical: 'https://www.pdftools.app/about' },
};

export default function AboutPage() {
  return (
    <div className="bg-gradient-to-br from-neutral-50 to-neutral-100 py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="mb-12 text-center">
          <h1 className="font-display text-4xl font-normal text-neutral-900 md:text-5xl">
            About <span className="gradient-text italic">PDF Tools</span>
          </h1>
          <p className="mt-4 text-xl text-neutral-500">
            Privacy-first PDF processing for everyone.
          </p>
        </div>

        <div className="space-y-8">
          <div className="rounded-2xl border border-neutral-100 bg-white p-8 shadow-sm">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100">
                <Shield className="h-5 w-5 text-violet-600" />
              </div>
              <h2 className="text-xl font-semibold text-neutral-800">How it works</h2>
            </div>
            <p className="leading-relaxed text-neutral-600">
              PDF Tools is built on modern browser APIs and WebAssembly. When you open a PDF in
              our tools, it&apos;s loaded directly into your browser&apos;s memory using JavaScript.
              All processing — merging, splitting, extracting, converting — happens on your device
              using libraries like <strong>pdf-lib</strong> and <strong>PDF.js</strong>.
            </p>
            <p className="mt-3 leading-relaxed text-neutral-600">
              Your files are <strong>never transmitted to any server</strong>. We have no backend
              PDF processing infrastructure because we don&apos;t need one. This is what
              &quot;client-side processing&quot; means in practice.
            </p>
          </div>

          <div className="rounded-2xl border border-neutral-100 bg-white p-8 shadow-sm">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100">
                <Zap className="h-5 w-5 text-orange-600" />
              </div>
              <h2 className="text-xl font-semibold text-neutral-800">Why no file size limits?</h2>
            </div>
            <p className="leading-relaxed text-neutral-600">
              Traditional online PDF services impose limits because processing large files on their
              servers is expensive. Since all processing happens on <em>your</em> hardware,
              the only limit is your device&apos;s available RAM. A modern laptop can handle
              hundreds of megabytes — or even gigabytes — without breaking a sweat.
            </p>
          </div>

          <div className="rounded-2xl border border-neutral-100 bg-white p-8 shadow-sm">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-100">
                <Code2 className="h-5 w-5 text-teal-600" />
              </div>
              <h2 className="text-xl font-semibold text-neutral-800">Open technologies</h2>
            </div>
            <p className="leading-relaxed text-neutral-600">
              PDF Tools is built with open-source libraries trusted by millions of developers:
            </p>
            <ul className="mt-3 space-y-1.5 text-neutral-600">
              <li>• <strong>pdf-lib</strong> — Create, merge, and modify PDFs in JavaScript</li>
              <li>• <strong>PDF.js</strong> — Mozilla&apos;s PDF rendering engine for page thumbnails</li>
              <li>• <strong>jsPDF</strong> — Generate PDFs from HTML content</li>
              <li>• <strong>html2canvas</strong> — Capture DOM elements as images</li>
              <li>• <strong>JSZip</strong> — Create ZIP archives client-side</li>
              <li>• <strong>Next.js</strong> — React framework for fast, SEO-friendly pages</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-neutral-100 bg-white p-8 shadow-sm">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-100">
                <Heart className="h-5 w-5 text-rose-600" />
              </div>
              <h2 className="text-xl font-semibold text-neutral-800">Our mission</h2>
            </div>
            <p className="leading-relaxed text-neutral-600">
              We believe that basic document utilities should be free, private, and accessible to
              everyone. No subscriptions, no accounts, no surveillance. PDF Tools exists to prove
              that privacy and convenience aren&apos;t mutually exclusive.
            </p>
            <p className="mt-3 text-neutral-500 text-sm">
              Questions? Reach us at{' '}
              <a href="mailto:info@pdftools.app" className="text-violet-600 hover:underline">
                info@pdftools.app
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
