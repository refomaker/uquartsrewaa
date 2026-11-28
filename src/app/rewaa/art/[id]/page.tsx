import { notFound } from 'next/navigation';
import { ArtworkDetail } from '@/components/ArtworkDetail';
import { getArtwork, getPublishedArtworks } from '@/lib/data';
import { getLocalizedText } from '@/lib/localization';
import { shareMetadata } from '@/lib/site-metadata';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const artwork = await getArtwork(id);

  if (!artwork) {
    return { title: 'العمل غير متاح' };
  }

  const origin = process.env.PRODUCTION_SITE_URL;
  const title = getLocalizedText(artwork, 'title', 'ar').value;
  const rawDescription = getLocalizedText(artwork, 'description', 'ar').value.trim().replace(/\s+/g, ' ');
  const description = rawDescription.length > 200
    ? `${rawDescription.slice(0, 197).trimEnd()}…`
    : rawDescription;
  const artist = getLocalizedText(artwork, 'artist', 'ar').value;
  const imageAlt = [title, artist].filter(Boolean).join(' — ');

  return {
    title,
    description,
    ...shareMetadata(title, description, {
      type: 'article',
      image: { url: artwork.image_url, alt: imageAlt },
    }),
    alternates: origin
      ? { canonical: `${origin.replace(/\/$/, '')}/rewaa/art/${artwork.id}` }
      : {},
  };
}

export default async function ArtworkPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const artwork = await getArtwork(id);

  if (!artwork) {
    notFound();
  }

  const orderedArtworks = (await getPublishedArtworks()).sort((left, right) =>
    left.title_ar.localeCompare(right.title_ar, 'ar'),
  );
  const artworkIndex = orderedArtworks.findIndex((item) => item.id === artwork.id);
  const previous = artworkIndex > 0 ? orderedArtworks[artworkIndex - 1] : undefined;
  const next = artworkIndex >= 0 && artworkIndex < orderedArtworks.length - 1
    ? orderedArtworks[artworkIndex + 1]
    : undefined;
  const candidates = orderedArtworks.filter((item) => item.id !== id);
  const sameTrack = artwork.track
    ? candidates.filter((item) => item.track === artwork.track)
    : [];
  const related = [
    ...sameTrack,
    ...candidates.filter((item) => !sameTrack.some((match) => match.id === item.id)),
  ].slice(0, 3);

  return <ArtworkDetail artwork={artwork} related={related} previous={previous} next={next} />;
}
