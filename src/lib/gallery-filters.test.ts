import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { getArtwork, getPublishedArtworks, orderArtworksByArabicTitle } from "./data";
import { demoArtworks } from "./demo-artworks";
import { filterArtworks } from "./gallery-filters";
import { exhibitionTracks } from "./types";

describe("archive track filtering", () => {
  it("shows every portfolio artwork when all tracks are selected", () => {
    expect(filterArtworks(demoArtworks, "", "all")).toHaveLength(14);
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

  it("keeps the gallery and detail navigation in Arabic title order", () => {
    const displayOrder = orderArtworksByArabicTitle(demoArtworks);
    const expectedIds = [
      "RWA-001",
      "RWA-002",
      "RWA-003",
      "RWA-004",
      "RWA-005",
      "RWA-014",
      "RWA-006",
      "RWA-007",
      "RWA-008",
      "RWA-009",
      "RWA-010",
      "RWA-011",
      "RWA-012",
      "RWA-013",
    ];

    expect(demoArtworks.map(({ id }) => id)).toEqual(expectedIds);
    expect(displayOrder.map(({ id }) => id)).toEqual(expectedIds);
    expect(demoArtworks.map(({ title_ar }) => title_ar)).toEqual(
      [...demoArtworks.map(({ title_ar }) => title_ar)].sort(
        new Intl.Collator("ar", { sensitivity: "base" }).compare,
      ),
    );

    const navigation = displayOrder.map((artwork, index) => ({
      id: artwork.id,
      previous: displayOrder[index - 1]?.id,
      next: displayOrder[index + 1]?.id,
    }));

    expect(navigation.map(({ id }) => id)).toEqual(expectedIds);
    expect(new Set(navigation.map(({ id }) => id)).size).toBe(14);
    expect(navigation.find(({ id }) => id === "RWA-005")?.next).toBe("RWA-014");
    expect(navigation.find(({ id }) => id === "RWA-014")).toMatchObject({
      previous: "RWA-005",
      next: "RWA-006",
    });
    expect(navigation.find(({ id }) => id === "RWA-006")?.previous).toBe("RWA-014");
  });

  it.each([
    ["nature-environment", 5],
    ["nostalgia-memory", 3],
    ["heritage", 6],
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

    expect(new Set(imageUrls).size).toBe(14);
    expect(
      imageUrls.every((imageUrl) => imageUrl.startsWith("/artworks/rewaa-submitted-photos/")),
    ).toBe(true);
    expect(
      imageUrls.every((imageUrl) => existsSync(join(process.cwd(), "public", imageUrl.slice(1)))),
    ).toBe(true);
  });

  it("preserves the supplied artist credits for all three artists", () => {
    const originalCollection = demoArtworks.filter((artwork) => Number(artwork.id.slice(-3)) <= 11);

    expect(
      originalCollection.every((artwork) => artwork.artist_ar === "عبدالعزيز مبروك فيصل البركاتي"),
    ).toBe(true);
    expect(
      originalCollection.every(
        (artwork) => artwork.artist_en === "Abdulaziz Mabrouk Faisal Al-Barakati",
      ),
    ).toBe(true);
    expect(
      demoArtworks
        .filter((artwork) => artwork.id === "RWA-012" || artwork.id === "RWA-013")
        .map(({ artist_ar, artist_en }) => [artist_ar, artist_en]),
    ).toEqual([
      ["ريماس محمد بن عبدالمجيد السليماني", "Rimas Mohammed bin Abdulmajeed Al-Sulaimani"],
      ["ريماس محمد بن عبدالمجيد السليماني", "Rimas Mohammed bin Abdulmajeed Al-Sulaimani"],
    ]);
    expect(demoArtworks.find(({ id }) => id === "RWA-014")).toMatchObject({
      artist_ar: "أكرم عبدالسلام أمين الله منديلي",
      artist_en: "Akram Abdulsalam Amin Allah Mandili",
    });
    expect(demoArtworks.every((artwork) => artwork.title_en && artwork.description_en)).toBe(true);
  });

  it("keeps each artwork available through the archive and detail lookup", async () => {
    const published = await getPublishedArtworks();

    expect(published).toHaveLength(14);
    expect(new Set(published.map((artwork) => artwork.id)).size).toBe(14);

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
