import Link from 'next/link';
import { FileText, Shield } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500">
                <FileText className="h-4 w-4 text-white" />
              </div>
              <span className="font-display text-xl gradient-text">PDF Tools</span>
            </Link>
            <p className="text-sm text-neutral-500 leading-relaxed">
              Free, private PDF tools that work entirely in your browser. No servers. No tracking.
            </p>
            <div className="mt-4 flex items-center gap-2 rounded-lg bg-green-50 px-3 py-2 text-xs font-medium text-green-700">
              <Shield className="h-3.5 w-3.5" />
              100% Private — No uploads
            </div>
          </div>

          {/* Tools */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-neutral-400">Tools</h4>
            <ul className="space-y-2.5">
              {[
                { href: '/merge-pdf', label: 'Merge PDF' },
                { href: '/split-pdf', label: 'Split PDF' },
                { href: '/extract-pdf', label: 'Extract Pages' },
                { href: '/generate-pdf', label: 'Generate PDF' },
                { href: '/pdf-to-images', label: 'PDF to Images' },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-neutral-600 hover:text-violet-600 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-neutral-400">Company</h4>
            <ul className="space-y-2.5">
              {[
                { href: '/about', label: 'About Us' },
                { href: '/privacy', label: 'Privacy Policy' },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-neutral-600 hover:text-violet-600 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-neutral-400">Contact</h4>
            <a
              href="mailto:info@pdftools.app"
              className="text-sm text-neutral-600 hover:text-violet-600 transition-colors"
            >
              info@pdftools.app
            </a>
            <p className="mt-3 text-xs text-neutral-400">
              Questions or feedback? We&apos;d love to hear from you.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-neutral-100 pt-6 sm:flex-row">
          <p className="text-xs text-neutral-400">© {new Date().getFullYear()} PDF Tools. All rights reserved.</p>
          <p className="text-xs text-neutral-400">Made with ❤️ for privacy-conscious users everywhere</p>
        </div>
      </div>
    </footer>
  );
}
