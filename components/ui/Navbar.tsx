'use client';
import { useState, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, FileText, ChevronDown } from 'lucide-react';

const tools = [
  { href: '/merge-pdf', label: 'Merge PDF' },
  { href: '/split-pdf', label: 'Split PDF' },
  { href: '/extract-pdf', label: 'Extract Pages' },
  { href: '/generate-pdf', label: 'Generate PDF' },
  { href: '/pdf-to-images', label: 'PDF to Images' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const pathname = usePathname();
  
  // Ref for the entire dropdown container
  const dropdownRef = useRef(null);
  let timeoutRef = useRef(null);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setToolsOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setToolsOpen(false);
    }, 150);
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-neutral-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500">
              <FileText className="h-4 w-4 text-white" />
            </div>
            <span className="font-display text-xl font-normal gradient-text">PDF Tools</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden items-center gap-6 md:flex">
            <Link
              href="/"
              className={`text-sm font-medium transition-colors hover:text-violet-600 ${pathname === '/' ? 'text-violet-600' : 'text-neutral-600'}`}
            >
              Home
            </Link>

            {/* Tools Dropdown - Hover version */}
            <div 
              className="relative"
              ref={dropdownRef}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button className="flex items-center gap-1 text-sm font-medium text-neutral-600 transition-colors hover:text-violet-600">
                Tools <ChevronDown className={`h-4 w-4 transition-transform ${toolsOpen ? 'rotate-180' : ''}`} />
              </button>
              {toolsOpen && (
                <div className="absolute top-full left-1/2 mt-2 w-44 -translate-x-1/2 rounded-xl border border-neutral-100 bg-white p-2 shadow-xl">
                  {tools.map((t) => (
                    <Link
                      key={t.href}
                      href={t.href}
                      className={`block rounded-lg px-3 py-2 text-sm transition-colors hover:bg-violet-50 hover:text-violet-700 ${pathname === t.href ? 'text-violet-600 bg-violet-50' : 'text-neutral-700'}`}
                    >
                      {t.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/about"
              className={`text-sm font-medium transition-colors hover:text-violet-600 ${pathname === '/about' ? 'text-violet-600' : 'text-neutral-600'}`}
            >
              About
            </Link>
            <Link
              href="/privacy"
              className={`text-sm font-medium transition-colors hover:text-violet-600 ${pathname === '/privacy' ? 'text-violet-600' : 'text-neutral-600'}`}
            >
              Privacy
            </Link>
          </div>

          {/* Desktop CTA */}
          <Link
            href="/merge-pdf"
            className="hidden md:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-5 py-2 text-sm font-semibold text-white shadow transition hover:shadow-lg hover:scale-105"
          >
            Get Started
          </Link>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-lg text-neutral-600 hover:bg-neutral-100"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-neutral-100 bg-white px-4 py-4">
          <div className="flex flex-col gap-1">
            <Link href="/" className="rounded-lg px-3 py-2.5 text-sm font-medium text-neutral-700 hover:bg-violet-50 hover:text-violet-700" onClick={() => setMobileOpen(false)}>
              Home
            </Link>
            <div className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-neutral-400">Tools</div>
            {tools.map((t) => (
              <Link
                key={t.href}
                href={t.href}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-neutral-700 hover:bg-violet-50 hover:text-violet-700 ml-2"
                onClick={() => setMobileOpen(false)}
              >
                {t.label}
              </Link>
            ))}
            <Link href="/about" className="rounded-lg px-3 py-2.5 text-sm font-medium text-neutral-700 hover:bg-violet-50 hover:text-violet-700" onClick={() => setMobileOpen(false)}>
              About
            </Link>
            <Link href="/privacy" className="rounded-lg px-3 py-2.5 text-sm font-medium text-neutral-700 hover:bg-violet-50 hover:text-violet-700" onClick={() => setMobileOpen(false)}>
              Privacy
            </Link>
            <Link
              href="/merge-pdf"
              className="mt-2 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-5 py-3 text-center text-sm font-semibold text-white shadow"
              onClick={() => setMobileOpen(false)}
            >
              Get Started Free
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}