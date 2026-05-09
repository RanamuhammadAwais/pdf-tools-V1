import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy — PDF Tools',
  description:
    'PDF Tools privacy policy. We collect no personal data, store no files, and use no tracking. Your documents never leave your device.',
  alternates: { canonical: 'https://www.pdftools.app/privacy' },
};

export default function PrivacyPage() {
  return (
    <div className="bg-gradient-to-br from-neutral-50 to-neutral-100 py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="mb-10">
          <h1 className="font-display text-4xl font-normal text-neutral-900 md:text-5xl">
            Privacy <span className="gradient-text italic">Policy</span>
          </h1>
          <p className="mt-3 text-neutral-500">Last updated: January 2026</p>
        </div>

        <div className="rounded-2xl border border-green-100 bg-green-50 p-6 mb-8">
          <p className="text-lg font-semibold text-green-800">
            🔒 TL;DR — Your files never leave your computer. We collect zero personal data.
          </p>
        </div>

        <div className="rounded-2xl border border-neutral-100 bg-white p-8 shadow-sm space-y-8 text-neutral-700">
          <section>
            <h2 className="text-xl font-semibold text-neutral-900 mb-3">1. File Processing</h2>
            <p className="leading-relaxed">
              All PDF processing on this website happens exclusively in your web browser. When you
              upload a file to any of our tools, it is loaded directly into your browser&apos;s
              memory and processed using JavaScript libraries running on your device. Your files
              are <strong>never transmitted to, stored on, or processed by any server</strong>.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-neutral-900 mb-3">2. Data We Collect</h2>
            <p className="leading-relaxed">
              We do not collect, store, or sell any personal information. We do not require account
              registration. We do not collect email addresses unless you contact us directly.
            </p>
            <p className="mt-3 leading-relaxed">
              We may collect anonymous, aggregated analytics data such as page views and tool usage
              counts using privacy-preserving analytics (no cookies, no fingerprinting). This data
              cannot be tied to any individual.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-neutral-900 mb-3">3. Cookies</h2>
            <p className="leading-relaxed">
              We do not use tracking cookies. We may use essential session cookies for functionality
              purposes only. We do not use advertising cookies or third-party tracking.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-neutral-900 mb-3">4. Third-Party Services</h2>
            <p className="leading-relaxed">
              Our website is hosted on Vercel, which may collect server logs including IP addresses
              for security and operational purposes. We use Google Fonts for typography, which may
              log font requests. We do not use advertising networks, social media tracking pixels,
              or affiliate tracking.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-neutral-900 mb-3">5. Children&apos;s Privacy</h2>
            <p className="leading-relaxed">
              Our services are not directed at children under 13. We do not knowingly collect any
              information from children.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-neutral-900 mb-3">6. Changes to This Policy</h2>
            <p className="leading-relaxed">
              We may update this privacy policy from time to time. Any changes will be posted on
              this page with an updated date. Continued use of the service after changes constitutes
              acceptance.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-neutral-900 mb-3">7. Contact</h2>
            <p className="leading-relaxed">
              For privacy concerns or questions, contact us at{' '}
              <a href="mailto:info@pdftools.app" className="text-violet-600 hover:underline">
                info@pdftools.app
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
