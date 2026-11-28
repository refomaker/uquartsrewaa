import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { getArtwork, getPublishedArtworks } from "./data";
import { demoArtworks } from "./demo-artworks";
import { filterArtworks } from "./gallery-filters";
import { exhibitionTracks } from "./types";

describe("archive track filtering", () => {
  it("shows every portfolio artwork when all tracks are selected", () => {
    expect(filterArtworks(demoArtworks, "", "all")).toHaveLength(13);
  });

  it("keeps untracked records in All tracks while excluding them from named tracks", () => {
    const untrackedArtwork = { ...demoArtworks[0], id: "UNTRACKED", track: undefined };
    const artworks = [...demoArtworks, untrackedArtwork];

    expect(filterArtworks(artworks, "", "all")).toContain(untrackedArtwork);
    expect(filterArtworks(artworks, "", "nature-environment")).not.toContain(untrackedArtwork);
  });

  it("requires every demo artwork to have a valid track", () => {
    const invalidTrackArtworks = demoArtworks.filter(
      ({ track }) => !track || !exhibitionTracks.includes(track),
    );

    expect(invalidTrackArtworks).toEqual([]);
    expect(demoArtworks.find(({ id }) => id === "RWA-010")?.track).toBe("nature-environment");
  });

  it("assigns RWA IDs in Arabic title order", () => {
    expect(demoArtworks.map(({ id }) => id)).toEqual(
      Array.from({ length: 13 }, (_, index) => `RWA-${String(index + 1).padStart(3, "0")}`),
    );
    expect(demoArtworks.map(({ title_ar }) => title_ar)).toEqual(
      [...demoArtworks.map(({ title_ar }) => title_ar)].sort(
        new Intl.Collator("ar", { sensitivity: "base" }).compare,
      ),
    );
  });

  it.each([
    ["nature-environment", 5],
    ["nostalgia-memory", 3],
    ["heritage", 5],
  ] as const)("shows only artworks assigned to %s", (track, expectedCount) => {
    const results = filterArtworks(demoArtworks, "", track);
    expect(results).toHaveLength(expectedCount);
    expect(results.every((artwork) => artwork.track === track)).toBe(true);
  });

  it("keeps keyword search combined with the selected track", () => {
    expect(
      filterArtworks(demoArtworks, "الملك عبدالعزيز", "heritage").map((artwork) => artwork.id),
    ).toEqual(["RWA-002"]);
    expect(
      filterArtworks(demoArtworks, "sunsetz", "nature-environment").map((artwork) => artwork.id),
    ).toEqual(["RWA-009"]);
    expect(filterArtworks(demoArtworks, "sunsetz", "heritage")).toHaveLength(0);
  });

  it("keeps every portfolio image local and unique", () => {
    const imageUrls = demoArtworks.map((artwork) => artwork.image_url);

    expect(new Set(imageUrls).size).toBe(13);
    expect(
      imageUrls.every((imageUrl) => imageUrl.startsWith("/artworks/rewaa-submitted-photos/")),
    ).toBe(true);
    expect(
      imageUrls.every((imageUrl) => existsSync(join(process.cwd(), "public", imageUrl.slice(1)))),
    ).toBe(true);
  });

  it("preserves the supplied artist credits for both collections", () => {
    expect(
      demoArtworks
        .slice(0, 11)
        .every((artwork) => artwork.artist_ar === "عبدالعزيز مبروك فيصل البركاتي"),
    ).toBe(true);
    expect(
      demoArtworks
        .slice(0, 11)
        .every((artwork) => artwork.artist_en === "Abdulaziz Mabrouk Faisal Al-Barakati"),
    ).toBe(true);
    expect(
      demoArtworks.slice(11).map(({ artist_ar, artist_en }) => [artist_ar, artist_en]),
    ).toEqual([
      ["ريماس السليماني", "Rimas Al-Sulaimani"],
      ["ريماس السليماني", "Rimas Al-Sulaimani"],
    ]);
    expect(demoArtworks.every((artwork) => artwork.title_en && artwork.description_en)).toBe(true);
  });

  it("keeps each artwork available through the archive and detail lookup", async () => {
    const published = await getPublishedArtworks();

    expect(published).toHaveLength(13);
    expect(new Set(published.map((artwork) => artwork.id)).size).toBe(13);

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
