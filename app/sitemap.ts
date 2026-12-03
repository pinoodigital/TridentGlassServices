import type { MetadataRoute } from 'next';
import { posts } from '@/lib/blog';
import { locations, services, site } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/services', ...services.map((s) => `/services/${s.slug}`), '/service-areas', ...locations.map((l) => `/${l.slug}`), '/consultation', '/blogs', '/careers'];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, lastModified: new Date() })),
    ...posts.map((p) => ({ url: `${site.url}/blogs/${p.slug}`, lastModified: new Date(p.date) })),
  ];
}
