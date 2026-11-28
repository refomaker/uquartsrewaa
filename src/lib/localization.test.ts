import { describe, expect, it } from "vitest";
import { getLocalizedText } from "./localization";

describe("getLocalizedText", () => {
  const item = { title_ar: "لوحة", title_en: "Artwork" };

  it("returns only the selected language and its direction", () => {
    expect(getLocalizedText(item, "title", "en")).toEqual({
      value: "Artwork",
      language: "en",
      direction: "ltr",
      usedFallback: false,
    });
  });

  it("falls back to the other language when the selected translation is empty", () => {
    expect(getLocalizedText({ title_ar: "لوحة", title_en: "" }, "title", "en")).toEqual({
      value: "لوحة",
      language: "ar",
      direction: "rtl",
      usedFallback: true,
    });
  });

  it("returns an empty value when both translations are missing", () => {
    expect(getLocalizedText({}, "title", "ar").value).toBe("");
  });
});
