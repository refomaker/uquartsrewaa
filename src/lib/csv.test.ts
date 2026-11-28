import { describe, it, expect } from "vitest";
import { artworkCsv } from "./csv";
describe("magazine CSV URLs", () => {
  it("uses configured production origin and preserves all required columns", () => {
    expect(
      artworkCsv(
        [{ id: "RW-0042", title_ar: "رواء", title_en: "Rewaa", status: "published" }],
        "https://archive.example/",
      ),
    ).toContain('"RW-0042","رواء","Rewaa","published","https://archive.example/rewaa/art/RW-0042"');
  });
  it("quotes commas and embedded quotation marks safely", () => {
    expect(
      artworkCsv(
        [{ id: "RW-0001", title_ar: 'عنوان, "جميل"', title_en: "Title", status: "draft" }],
        "https://x.test",
      ),
    ).toContain('"عنوان, ""جميل"""');
  });
});
