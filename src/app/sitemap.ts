import { MetadataRoute } from 'next';
import { site } from '@/content/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    { url: site.url, lastModified, changeFrequency: 'monthly', priority: 1 },
    { url: `${site.url}/ai-shain`, lastModified, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${site.url}/n8n`, lastModified, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${site.url}/privacy-policy`, lastModified, changeFrequency: 'yearly', priority: 0.3 },
  ];
}
