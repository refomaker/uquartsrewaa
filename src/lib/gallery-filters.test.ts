import { describe, expect, it } from 'vitest';
import { getArtwork, getPublishedArtworks } from './data';
import { demoArtworks } from './demo-artworks';
import { filterArtworks } from './gallery-filters';

describe('archive track filtering', () => {
  it('shows every portfolio artwork when all tracks are selected', () => {
    expect(filterArtworks(demoArtworks, '', 'all')).toHaveLength(11);
  });

  it('assigns RWA IDs in Arabic title order', () => {
    expect(demoArtworks.map(({ id }) => id)).toEqual(
      Array.from({ length: 11 }, (_, index) => `RWA-${String(index + 1).padStart(3, '0')}`),
    );
    expect(demoArtworks.map(({ title_ar }) => title_ar)).toEqual(
      [...demoArtworks.map(({ title_ar }) => title_ar)].sort((a, b) => a.localeCompare(b, 'ar')),
    );
  });

  it.each([
    ['nature-environment', 4],
    ['nostalgia-memory', 2],
    ['heritage', 4],
  ] as const)('shows only artworks assigned to %s', (track, expectedCount) => {
    const results = filterArtworks(demoArtworks, '', track);
    expect(results).toHaveLength(expectedCount);
    expect(results.every((artwork) => artwork.track === track)).toBe(true);
  });

  it('keeps keyword search combined with the selected track', () => {
    expect(filterArtworks(demoArtworks, 'الملك عبدالعزيز', 'heritage').map((artwork) => artwork.id))
      .toEqual(['RWA-002']);
    expect(filterArtworks(demoArtworks, 'sunsetz', 'nature-environment').map((artwork) => artwork.id))
      .toEqual(['RWA-009']);
    expect(filterArtworks(demoArtworks, 'sunsetz', 'heritage')).toHaveLength(0);
  });

  it('keeps every portfolio image local and unique', () => {
    const imageUrls = demoArtworks.map((artwork) => artwork.image_url);

    expect(new Set(imageUrls).size).toBe(11);
    expect(imageUrls.every((imageUrl) => imageUrl.startsWith('/artworks/rewaa-submitted-photos/')))
      .toBe(true);
  });

  it('credits the artist name supplied for this collection', () => {
    expect(demoArtworks.every((artwork) => artwork.artist_ar === 'عبدالعزيز مبروك فيصل البركاتي'))
      .toBe(true);
    expect(demoArtworks.every((artwork) => artwork.artist_en === 'Abdulaziz Mabrouk Faisal Al-Barakati'))
      .toBe(true);
    expect(demoArtworks.every((artwork) => artwork.title_en && artwork.description_en)).toBe(true);
  });

  it('keeps each artwork available through the archive and detail lookup', async () => {
    const published = await getPublishedArtworks();

    expect(published).toHaveLength(11);
    expect(new Set(published.map((artwork) => artwork.id)).size).toBe(11);

    for (const artwork of demoArtworks) {
      const detail = await getArtwork(artwork.id);

      expect(detail).toMatchObject({
        id: artwork.id,
        image_url: artwork.image_url,
      });
      expect(detail?.track).toBe(artwork.track);
    }
  });
});
