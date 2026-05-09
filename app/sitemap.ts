import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://www.pdftools.app';
  const now = new Date().toISOString();

  return [
    { url: base, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${base}/merge-pdf`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/split-pdf`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/extract-pdf`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/generate-pdf`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/pdf-to-images`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/about`, lastModified: now, changeFrequency: 'yearly', priority: 0.5 },
    { url: `${base}/privacy`, lastModified: now, changeFrequency: 'yearly', priority: 0.4 },
  ];
}
