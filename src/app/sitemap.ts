import type { MetadataRoute } from 'next';
import { getPublishedArtworks } from '@/lib/data';
import { SITE_URL } from '@/lib/site-metadata';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: MetadataRoute.Sitemap = [
    { url: SITE_URL, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/rewaa`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/club`, changeFrequency: 'monthly', priority: 0.6 },
  ];
  const artworks = await getPublishedArtworks();

  return [
    ...pages,
    ...artworks.map((artwork) => ({
      url: `${SITE_URL}/rewaa/art/${encodeURIComponent(artwork.id)}`,
      lastModified: artwork.updated_at ? new Date(artwork.updated_at) : undefined,
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    })),
  ];
}
