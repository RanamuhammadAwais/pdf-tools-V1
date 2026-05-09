# PDF Tools — Free, Private, Browser-Based PDF Processing

A production-ready PDF tools website built with Next.js 15, TypeScript, and Tailwind CSS. All processing happens 100% client-side — no file uploads, no servers, completely private.

## Features

- 🔀 **Merge PDF** — Combine multiple PDFs with drag-and-drop reordering
- ✂️ **Split PDF** — Visually select pages to split into separate files
- 📄 **Extract Pages** — Enter a range like "1-5, 7, 10-12" to extract
- ✍️ **Generate PDF** — Rich text editor → PDF with A4/Letter/Legal support
- 🖼️ **PDF to Images** — Convert pages to PNG/JPEG, download as ZIP

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **pdf-lib** — PDF manipulation
- **pdfjs-dist** — PDF rendering / thumbnails
- **jsPDF + html2canvas** — Generate PDFs from HTML
- **JSZip** — Client-side ZIP creation
- **react-dropzone** — File drag and drop
- **sonner** — Toast notifications
- **lucide-react** — Icons

## Getting Started

### Requirements
- Node.js 18+
- npm or yarn

### Install

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Build

```bash
npm run build
npm start
```

### Deploy to Vercel

```bash
npx vercel --prod
```

Or connect your GitHub repo to Vercel for automatic deployments.

## Privacy

All PDF processing is 100% client-side. Files are loaded into browser memory using JavaScript and never transmitted to any server. See `/app/privacy/page.tsx` for the full privacy policy.

## SEO

- Unique `generateMetadata()` per page
- Sitemap at `/sitemap.xml` (auto-generated)
- Robots.txt at `/robots.txt`
- Open Graph + Twitter Card meta tags
- JSON-LD SoftwareApplication schema on homepage
- Canonical URLs

## Configuration

Update `app/layout.tsx`:
- Replace `YOUR_GOOGLE_VERIFICATION_CODE` with your Google Search Console verification code
- Replace `https://www.pdftools.app` with your actual domain

## License

MIT
