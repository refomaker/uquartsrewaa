"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Artwork } from "@/lib/types";
import { useSitePreferences } from "@/components/ThemeProvider";
import { LocalizedMetadata } from "@/components/LocalizedMetadata";
import { TrackTag } from "@/components/TrackTag";
import { getLocalizedText } from "@/lib/localization";

const mediumLabelsAr: Record<string, string> = {
  "Oil on canvas": "ألوان زيتية على قماش",
  "Acrylic and collage": "أكريليك وكولاج",
  "Digital photography": "تصوير رقمي",
  "Watercolor on paper": "ألوان مائية على ورق",
  "Ink on paper": "حبر على ورق",
  "Acrylic on canvas": "أكريليك على قماش",
  "Print and collage": "طباعة وكولاج",
  "Woven fibers": "ألياف منسوجة",
};

export function ArtworkDetail({
  artwork: a,
  related,
  previous,
  next,
}: {
  artwork: Artwork;
  related: Artwork[];
  previous?: Artwork;
  next?: Artwork;
}) {
  const [shareMessage, setShareMessage] = useState("");
  const { lang, theme } = useSitePreferences();
  const ar = lang === "ar";
  const title = getLocalizedText(a, "title", lang);
  const description = getLocalizedText(a, "description", lang);
  const artist = getLocalizedText(a, "artist", lang);
  const medium = getLocalizedText(
    { medium_ar: mediumLabelsAr[a.medium], medium_en: a.medium },
    "medium",
    lang,
  );
  const previousTitle = previous ? getLocalizedText(previous, "title", lang) : null;
  const nextTitle = next ? getLocalizedText(next, "title", lang) : null;
  const previousArrowPointsRight = ar;
  const nextArrowPointsRight = !ar;
  const titleAr = getLocalizedText(a, "title", "ar").value;
  const titleEn = getLocalizedText(a, "title", "en").value;
  const descriptionAr = getLocalizedText(a, "description", "ar").value;
  const descriptionEn = getLocalizedText(a, "description", "en").value;
  const artistAr = getLocalizedText(a, "artist", "ar").value;
  const artistEn = getLocalizedText(a, "artist", "en").value;
  const dimensions = a.dimensions?.trim().replace(/\s*(cm|سم)$/i, "");
  const dimensionValue = dimensions
    ? ar
      ? dimensions.replace(/\d/g, (digit) => "٠١٢٣٤٥٦٧٨٩"[Number(digit)])
      : dimensions
    : "";
  const dimensionUnit = ar ? "سم" : "cm";

  async function shareArtwork() {
    const shareData = { title: title.value, url: window.location.href };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
    }

    try {
      await navigator.clipboard.writeText(shareData.url);
      setShareMessage(ar ? "تم نسخ الرابط" : "Link copied");
    } catch {
      setShareMessage(ar ? "تعذرت مشاركة الرابط" : "Unable to share link");
    }
  }

  return (
    <main className={`site ${theme}`} dir={ar ? "rtl" : "ltr"} lang={lang}>
      <LocalizedMetadata
        title_ar={`${titleAr} | معرض رواء`}
        title_en={`${titleEn} | Rewaa Exhibition`}
        description_ar={descriptionAr}
        description_en={descriptionEn}
        imageAlt_ar={[titleAr, artistAr].filter(Boolean).join(" — ")}
        imageAlt_en={[titleEn, artistEn].filter(Boolean).join(" — ")}
        imageUrl={a.image_url}
      />
      <article className="detail">
        <div className="detail-image">
          <Image
            src={a.image_url}
            alt={title.value}
            width={a.image_width ?? 1200}
            height={a.image_height ?? 900}
            priority
            sizes="(max-width: 800px) 100vw, 70vw"
          />
        </div>
        <div className="detail-info">
          <div className="detail-label-row">
            <span className="eyebrow" lang="en" dir="ltr">
              {a.id}
            </span>
            <TrackTag track={a.track} language={lang} />
          </div>
          <h1 lang={title.language} dir={title.direction}>
            {title.value}
          </h1>
          {artist.value && (
            <p className="detail-artist">
              <span lang={artist.language} dir={artist.direction}>
                {artist.language === "ar" ? "الفنان" : "Artist"} / {artist.value}
              </span>
            </p>
          )}
          <div className="detail-description">
            {description.value && (
              <p lang={description.language} dir={description.direction}>
                {description.value}
              </p>
            )}
          </div>
          <dl className="facts">
            {medium.value && (
              <div>
                <dt>{medium.language === "ar" ? "الخامة" : "Medium"}</dt>
                <dd lang={medium.language} dir={medium.direction}>
                  {medium.value}
                </dd>
              </div>
            )}
            {a.year && (
              <div>
                <dt>{ar ? "السنة" : "Year"}</dt>
                <dd>{a.year}</dd>
              </div>
            )}
            {dimensionValue && (
              <div>
                <dt>{ar ? "الأبعاد" : "Dimensions"}</dt>
                <dd lang={ar ? "ar" : "en"} dir={ar ? "rtl" : "ltr"}>
                  <bdi dir="ltr">{dimensionValue}</bdi> {dimensionUnit}
                </dd>
              </div>
            )}
          </dl>
          <div className="artwork-share-wrap">
            <button className="share-button" type="button" onClick={shareArtwork}>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
                <path
                  d="M12 15V3m0 0L7.5 7.5M12 3l4.5 4.5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {ar ? "مشاركة العمل" : "Share artwork"}
            </button>
            <span className="share-message" aria-live="polite">
              {shareMessage}
            </span>
          </div>
        </div>
      </article>
      {(previous || next) && (
        <nav
          className="artwork-navigation"
          dir={ar ? "rtl" : "ltr"}
          aria-label={ar ? "التنقل بين الأعمال الفنية" : "Navigate between artworks"}
        >
          {previous ? (
            <Link
              className="artwork-nav-link artwork-nav-link--previous"
              href={`/rewaa/art/${previous.id}`}
              aria-label={
                ar
                  ? `العمل السابق: ${previousTitle?.value}`
                  : `Previous artwork: ${previousTitle?.value}`
              }
            >
              <div className="artwork-nav-copy">
                <span className="artwork-nav-label">
                  {previousTitle?.language === "ar" ? "العمل السابق" : "Previous artwork"}
                </span>
                <strong lang={previousTitle?.language} dir={previousTitle?.direction}>
                  {previousTitle?.value}
                </strong>
                <span className="artwork-nav-id" lang="en" dir="ltr">
                  {previous.id}
                </span>
              </div>
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="none"
                aria-hidden="true"
                style={{ transform: previousArrowPointsRight ? undefined : "scaleX(-1)" }}
              >
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </Link>
          ) : (
            <span aria-hidden="true" />
          )}
          {next ? (
            <Link
              className="artwork-nav-link artwork-nav-link--next"
              href={`/rewaa/art/${next.id}`}
              aria-label={
                ar ? `العمل التالي: ${nextTitle?.value}` : `Next artwork: ${nextTitle?.value}`
              }
            >
              <div className="artwork-nav-copy">
                <span className="artwork-nav-label">
                  {nextTitle?.language === "ar" ? "العمل التالي" : "Next artwork"}
                </span>
                <strong lang={nextTitle?.language} dir={nextTitle?.direction}>
                  {nextTitle?.value}
                </strong>
                <span className="artwork-nav-id" lang="en" dir="ltr">
                  {next.id}
                </span>
              </div>
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="none"
                aria-hidden="true"
                style={{ transform: nextArrowPointsRight ? undefined : "scaleX(-1)" }}
              >
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </Link>
          ) : (
            <span aria-hidden="true" />
          )}
        </nav>
      )}
      {related.length > 0 && (
        <section className="related">
          <h2>{ar ? "أعمال أخرى" : "Related works"}</h2>
          <div className="related-grid">
            {related.map((x) => (
              <Link className="art-card related-card" href={`/rewaa/art/${x.id}`} key={x.id}>
                <div className="art-image">
                  <Image
                    src={x.thumbnail_url || x.image_url}
                    alt={getLocalizedText(x, "title", lang).value}
                    width={x.image_width ?? 1200}
                    height={x.image_height ?? 900}
                    sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 33vw"
                  />
                  <div className="art-image-overlays">
                    <span className="art-id" lang="en" dir="ltr">
                      {x.id}
                    </span>
                    <TrackTag track={x.track} language={lang} />
                  </div>
                  <span className="art-arrow" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      width="22"
                      height="22"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M7 17 17 7" />
                      <path d="M8 7h9v9" />
                    </svg>
                  </span>
                </div>
                <div className="art-meta">
                  {x.medium && (
                    <span className="art-category">
                      {(() => {
                        const localizedMedium = getLocalizedText(
                          { medium_ar: mediumLabelsAr[x.medium], medium_en: x.medium },
                          "medium",
                          lang,
                        );
                        return (
                          <span lang={localizedMedium.language} dir={localizedMedium.direction}>
                            {localizedMedium.value}
                          </span>
                        );
                      })()}
                    </span>
                  )}
                  <h3
                    lang={getLocalizedText(x, "title", lang).language}
                    dir={getLocalizedText(x, "title", lang).direction}
                  >
                    {getLocalizedText(x, "title", lang).value}
                  </h3>
                  {getLocalizedText(x, "artist", lang).value && (
                    <p
                      lang={getLocalizedText(x, "artist", lang).language}
                      dir={getLocalizedText(x, "artist", lang).direction}
                    >
                      {getLocalizedText(x, "artist", lang).language === "ar" ? "الفنان" : "Artist"}{" "}
                      / {getLocalizedText(x, "artist", lang).value}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
