import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Merge, Scissors, FileOutput, FileText, Image,
  Lock, Zap, Wifi, ChevronRight, Star, Shield, ArrowRight, Construction
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Free PDF Tools — Merge, Split, Extract, Generate PDFs | 100% Private',
  description:
    'Free online PDF tools that work 100% in your browser. Merge, split, extract pages, generate, and convert PDFs to images — no file uploads, completely private.',
};

const tools = [
  {
    href: '/merge-pdf',
    icon: Merge,
    label: 'Merge PDF',
    desc: 'Combine multiple PDFs into one seamless document',
    gradient: 'from-violet-500 to-purple-600',
    bg: 'from-violet-50 to-purple-50',
    border: 'border-violet-100',
    iconBg: 'bg-violet-100 text-violet-600',
  },
  {
    href: '/split-pdf',
    icon: Scissors,
    label: 'Split PDF',
    desc: 'Break a PDF into individual pages or groups',
    gradient: 'from-fuchsia-500 to-pink-600',
    bg: 'from-fuchsia-50 to-pink-50',
    border: 'border-fuchsia-100',
    iconBg: 'bg-fuchsia-100 text-fuchsia-600',
  },
  {
    href: '/extract-pdf',
    icon: FileOutput,
    label: 'Extract Pages',
    desc: 'Pull out specific page ranges into a new PDF',
    gradient: 'from-orange-500 to-amber-500',
    bg: 'from-orange-50 to-amber-50',
    border: 'border-orange-100',
    iconBg: 'bg-orange-100 text-orange-600',
  },
  {
    href: '/generate-pdf',
    icon: FileText,
    label: 'Generate PDF',
    desc: 'Create a PDF from rich text with formatting',
    gradient: 'from-rose-500 to-red-500',
    bg: 'from-rose-50 to-red-50',
    border: 'border-rose-100',
    iconBg: 'bg-rose-100 text-rose-600',
  },
  {
    href: '/pdf-to-images',
    icon: Image,
    label: 'PDF to Images',
    desc: 'Convert every page to high-quality PNG or JPEG',
    gradient: 'from-teal-500 to-cyan-500',
    bg: 'from-teal-50 to-cyan-50',
    border: 'border-teal-100',
    iconBg: 'bg-teal-100 text-teal-600',
  },
];

const features = [
  {
    icon: Lock,
    title: '100% Private',
    desc: 'Your files never leave your device. All processing happens in your browser using WebAssembly — zero server uploads, ever.',
    color: 'text-violet-600',
    bg: 'bg-violet-50',
  },
  {
    icon: Zap,
    title: 'Unlimited File Size',
    desc: "No artificial limits. Process gigabyte-sized PDFs because everything stays on your machine — your hardware is the only constraint.",
    color: 'text-orange-600',
    bg: 'bg-orange-50',
  },
  {
    icon: Wifi,
    title: 'Works Offline',
    desc: 'Once loaded, all tools work without internet. Perfect for sensitive documents or spotty connections.',
    color: 'text-teal-600',
    bg: 'bg-teal-50',
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden hero-gradient py-20 md:py-28 lg:py-36">
        {/* Decorative blobs */}
        <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-violet-200 opacity-30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-orange-200 opacity-30 blur-3xl" />
        <div className="pointer-events-none absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fuchsia-100 opacity-40 blur-3xl" />

        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          {/* Trust badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white/80 px-4 py-2 text-sm font-medium text-violet-700 shadow-sm backdrop-blur-sm">
            <Shield className="h-4 w-4 text-violet-500" />
            Your files never leave your computer
          </div>

          <h1 className="font-display text-4xl font-normal leading-tight text-neutral-900 sm:text-5xl md:text-6xl lg:text-7xl">
            Free PDF Tools —{' '}
            <span className="gradient-text italic">100% Private.</span>
            <br />
            No Uploads. Works in Your Browser.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-neutral-600 md:text-xl">
            Merge, split, extract, generate, and convert PDFs without sending your files to any
            server. Unlimited file sizes. Free forever.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="#tools"
              className="btn-gradient inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-semibold text-white shadow-lg"
            >
              Explore Tools
              <ChevronRight className="h-5 w-5" />
            </a>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white/80 px-8 py-4 text-base font-semibold text-neutral-700 shadow-sm transition hover:bg-white hover:border-violet-300"
            >
              How it works
            </Link>
          </div>

          {/* Social proof */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-neutral-500">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
              ))}
              <span className="ml-1">Loved by 50,000+ users</span>
            </div>
            <div className="h-4 w-px bg-neutral-300" />
            <span>🔐 No account needed</span>
            <div className="h-4 w-px bg-neutral-300" />
            <span>✅ Open source friendly</span>
          </div>
        </div>
      </section>

      {/* Tools Grid */}
      <section id="tools" className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="font-display text-3xl font-normal text-neutral-900 md:text-4xl">
              All the PDF tools you need,{' '}
              <span className="gradient-text italic">completely free</span>
            </h2>
            <p className="mt-3 text-neutral-500 text-lg">
              No sign-up. No limits. No cloud.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link key={tool.href} href={tool.href} className="group block">
                  <div
                    className={`card-hover h-full rounded-2xl border ${tool.border} bg-gradient-to-br ${tool.bg} p-6 shadow-sm flex flex-col`}
                  >
                    <div className={`mb-4 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${tool.iconBg}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mb-2 text-lg font-semibold text-neutral-800">{tool.label}</h3>
                    <p className="mb-4 flex-1 text-sm leading-relaxed text-neutral-500">{tool.desc}</p>
                    <div className="mt-auto">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r ${tool.gradient} px-4 py-1.5 text-sm font-medium text-white`}
                      >
                        Use tool <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}

            {/* Coming Soon Card - Not a link */}
            <div className="rounded-2xl border-2 border-dashed border-neutral-300 bg-gradient-to-br from-neutral-50 to-gray-100 p-6 shadow-sm flex flex-col h-full">
              <div className="mb-4 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-gray-400 to-gray-500">
                <Construction className="h-6 w-6 text-white" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-neutral-700">More Tools Coming Soon</h3>
              <p className="mb-4 flex-1 text-sm leading-relaxed text-neutral-500">
                We're actively developing new features like PDF compression, watermarking, OCR, and more.
              </p>
              <div className="mt-auto">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-gray-400 to-gray-500 px-4 py-1.5 text-sm font-medium text-white opacity-75">
                  <span>🚀 Coming Soon</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why section */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="font-display text-3xl font-normal text-neutral-900 md:text-4xl">
              Why choose{' '}
              <span className="gradient-text italic">PDF Tools?</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="rounded-2xl border border-neutral-100 p-8 shadow-sm text-center h-full">
                  <div className={`mx-auto mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl ${f.bg}`}>
                    <Icon className={`h-7 w-7 ${f.color}`} />
                  </div>
                  <h3 className="mb-3 text-xl font-semibold text-neutral-800">{f.title}</h3>
                  <p className="leading-relaxed text-neutral-500">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Privacy CTA Banner */}
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="rounded-3xl bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-600 p-10 text-center shadow-2xl">
            <div className="mb-4 text-5xl">🔒</div>
            <h2 className="font-display text-3xl font-normal text-white md:text-4xl">
              Your privacy is non-negotiable
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-violet-100 text-lg">
              Unlike other PDF services, we never store, transmit, or analyze your documents.
              Everything is processed locally using your device&apos;s CPU and memory.
            </p>
            <Link
              href="/privacy"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3 font-semibold text-violet-700 shadow transition hover:bg-violet-50"
            >
              Read our privacy policy <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}