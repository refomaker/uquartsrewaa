import type { Metadata } from 'next';
import { getPublishedArtworks } from '@/lib/data';
import { Gallery } from '@/components/Gallery';
import { SITE_DESCRIPTION, SITE_TITLE, shareMetadata } from '@/lib/site-metadata';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: 'معرض رواء | أرشيف الأعمال الفنية',
  description: SITE_DESCRIPTION,
  ...shareMetadata('معرض رواء | أرشيف الأعمال الفنية', SITE_DESCRIPTION),
};

export default async function Home() {
  return <Gallery artworks={await getPublishedArtworks()} />;
}
