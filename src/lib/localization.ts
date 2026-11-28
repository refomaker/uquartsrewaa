import type { Language } from "@/components/ThemeProvider";
import type { ExhibitionTrack } from "@/lib/types";

const trackNames: Record<ExhibitionTrack, Record<Language, string>> = {
  "nature-environment": {
    ar: "الطبيعة والبيئة",
    en: "Nature & Environment",
  },
  "nostalgia-memory": {
    ar: "الحنين والذاكرة",
    en: "Nostalgia & Memory",
  },
  heritage: {
    ar: "التراث",
    en: "Heritage",
  },
};

export function getTrackName(track: ExhibitionTrack | undefined, language: Language) {
  return track ? trackNames[track][language] : "";
}

type LocalizedText = {
  value: string;
  language: Language;
  direction: "rtl" | "ltr";
  usedFallback: boolean;
};

export function getLocalizedText(item: object, field: string, language: Language): LocalizedText {
  const values = item as Record<string, unknown>;
  const preferred = values[`${field}_${language}`];
  const fallbackLanguage: Language = language === "ar" ? "en" : "ar";
  const fallback = values[`${field}_${fallbackLanguage}`];
  const hasPreferred = typeof preferred === "string" && preferred.trim().length > 0;
  const value = hasPreferred ? (preferred as string) : typeof fallback === "string" ? fallback : "";
  const resolvedLanguage = hasPreferred ? language : fallbackLanguage;

  return {
    value,
    language: resolvedLanguage,
    direction: resolvedLanguage === "ar" ? "rtl" : "ltr",
    usedFallback: !hasPreferred && value.length > 0,
  };
}
