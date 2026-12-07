import type { MetadataRoute } from 'next';
import { PAGES, site } from '@/lib/data';

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((p) => ({
    url: site.url + (p.href === '/' ? '' : p.href),
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: p.href === '/' ? 1 : 0.8,
  }));
}
