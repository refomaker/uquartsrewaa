"use client";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { exhibitionTracks, type Artwork, type ExhibitionTrack } from "@/lib/types";
import { filterArtworks } from "@/lib/gallery-filters";
import { useSitePreferences } from "@/components/ThemeProvider";
import { LocalizedMetadata } from "@/components/LocalizedMetadata";
import { TrackTag } from "@/components/TrackTag";
import { getLocalizedText } from "@/lib/localization";
const copy = {
  ar: {
    club: "نادي التصاميم والفنون · جامعة أم القرى",
    nav: "حكاية رواء",
    intro: "جمالٌ يُعرض، ومهارةٌ تُصقل، وشغفٌ يرتوي",
    description: "أرشيف يحتضن تنوّع الرؤى الفنية، ويمنح كل تجربة مساحةً تُرى وتُكتشف.",
    search: "ابحث عن عمل أو فنان",
    allTracks: "جميع المسارات",
    tracks: {
      "nature-environment": "مسار الطبيعة والبيئة",
      "nostalgia-memory": "مسار الحنين والذاكرة",
      heritage: "مسار التراث",
    },
    trackLabel: "المسار",
    works: "عمل فني",
    copyright: "© 2026 جميع حقوق الموقع محفوظة لإدارة نادي التصاميم والفنون.",
    about:
      "نؤمن بأن الإبداع يتجاوز حدود الفن والتصميم، وأن لكل فكرة مساحة تستحق أن تُرى وتُعبّر عن صاحبها. نسعى إلى فتح آفاق جديدة للمواهب، وصناعة تجارب تثري الخيال وتحول الأفكار إلى أثر ملموس.",
    medium: "الخامة",
    artist: "الفنان",
    toggle: "English",
    empty: "لا توجد أعمال تطابق البحث.",
  },
  en: {
    club: "DESIGNS & ARTS CLUB · UMM AL-QURA UNIVERSITY",
    nav: "Rewaa story",
    intro: "Beauty on display, skill refined, passion replenished.",
    description:
      "An archive embracing diverse artistic visions, giving each experience space to be seen and discovered.",
    search: "Search artwork or artist",
    allTracks: "All tracks",
    tracks: {
      "nature-environment": "Nature & Environment Track",
      "nostalgia-memory": "Nostalgia & Memory Track",
      heritage: "Heritage Track",
    },
    trackLabel: "Track",
    works: "artworks",
    copyright: "© 2026 All website rights reserved to the Designs & Arts Club administration.",
    about:
      "We believe creativity goes beyond the boundaries of art and design, and that every idea deserves space to be seen and express its creator. We seek to open new horizons for talent and create experiences that enrich the imagination and turn ideas into tangible impact.",
    medium: "Medium",
    artist: "Artist",
    toggle: "العربية",
    empty: "No artworks match your search.",
  },
};
export function Gallery({ artworks }: { artworks: Artwork[] }) {
  const [query, setQuery] = useState(""),
    [track, setTrack] = useState<ExhibitionTrack | "all">("all");
  const { theme, lang } = useSitePreferences();
  const rtl = lang === "ar",
    t = copy[lang];
  const shown = useMemo(() => filterArtworks(artworks, query, track), [artworks, query, track]);
  const workCount = rtl
    ? `${shown.length} ${shown.length === 0 ? "أعمال" : shown.length === 1 ? "عمل" : shown.length === 2 ? "عملان" : shown.length % 100 >= 3 && shown.length % 100 <= 10 ? "أعمال" : "عملًا"} في ${track === "all" ? "جميع المسارات" : t.tracks[track]}`
    : `${shown.length} ${shown.length === 1 ? "artwork" : "artworks"} ${track === "all" ? "across all tracks" : `in ${t.tracks[track]}`}`;
  return (
    <main className={`site ${theme}`} dir={rtl ? "rtl" : "ltr"} lang={lang}>
      <LocalizedMetadata
        title_ar="معرض رواء | أرشيف الأعمال الفنية"
        title_en="Rewaa Exhibition | Artwork Archive"
        description_ar={copy.ar.description}
        description_en={copy.en.description}
        imageUrl="/club-social-card.png"
      />
      <h1 className="sr-only">{rtl ? "معرض رواء" : "Rewaa exhibition"}</h1>
      <section className="hero">
        <div className="hero-content">
          <Image
            className="hero-logo"
            src={theme === "dark" ? "/logos/rewaa-dark.png" : "/logos/rewaa-light.png"}
            alt={rtl ? "شعار رواء" : "Rewaa logo"}
            width={theme === "dark" ? 1054 : 1073}
            height={theme === "dark" ? 1008 : 986}
            sizes="(max-width: 600px) 75vw, 460px"
            priority
          />
          <p className="hero-intro" dir={rtl ? "rtl" : "ltr"}>
            {rtl ? (
              <>
                <span>جمالٌ يُعرض،</span>
                <span>ومهارةٌ تُصقل،</span>
                <span>وشغفٌ يرتوي</span>
              </>
            ) : (
              t.intro
            )}
          </p>
          <p className="hero-description">{t.description}</p>
          <a href="#gallery" className="hero-cta">
            {rtl ? "استكشف الأرشيف" : "Explore the archive"}
            <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div className="hero-orbit orbit-one" />
        <div className="hero-orbit orbit-two" />
      </section>
      <section className="gallery-section" id="gallery">
        <div className="section-heading">
          <span className="work-count">{workCount}</span>
        </div>
        <div className="filters">
          <label className="search-box">
            <span aria-hidden="true">⌕</span>
            <input
              id="gallery-search"
              name="search"
              aria-label={t.search}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.search}
            />
          </label>
          <select
            id="gallery-track"
            name="track"
            value={track}
            onChange={(e) => setTrack(e.target.value as ExhibitionTrack | "all")}
            aria-label={t.trackLabel}
          >
            <option value="all">{t.allTracks}</option>
            {exhibitionTracks.map((option) => (
              <option key={option} value={option}>
                {t.tracks[option]}
              </option>
            ))}
          </select>
        </div>
        {shown.length === 0 ? (
          <div className="empty-state">
            <p>{query.trim() ? `${t.empty} «${query.trim()}»` : t.empty}</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setTrack("all");
              }}
            >
              {rtl ? "مسح البحث والفلتر" : "Clear search and filter"}
            </button>
          </div>
        ) : (
          <div className="art-grid">
            {shown.map((a) => {
              const title = getLocalizedText(a, "title", lang);
              const artist = getLocalizedText(a, "artist", lang);
              return (
                <Link key={a.id} className="art-card" href={`/rewaa/art/${a.id}`}>
                  <div className="art-image">
                    <Image
                      src={a.thumbnail_url || a.image_url}
                      alt={title.value}
                      width={a.image_width ?? 1200}
                      height={a.image_height ?? 900}
                      sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 33vw"
                    />
                    <div className="art-image-overlays">
                      <span className="art-id" lang="en" dir="ltr">
                        {a.id}
                      </span>
                      <TrackTag track={a.track} language={lang} />
                    </div>
                    <span className="art-arrow" aria-hidden="true">
                      {" "}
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
                    <h3 lang={title.language} dir={title.direction}>
                      {title.value}
                    </h3>
                    <p lang={artist.language} dir={artist.direction}>
                      {artist.language === "ar" ? "الفنان" : "Artist"} / {artist.value}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>
      <section className="about-band">
        <div className="partner-logos">
          <Image
            src={`/logos/club-${rtl ? "ar" : "en"}-${theme === "dark" ? "white" : "light"}.png`}
            alt={rtl ? "شعار نادي التصاميم والفنون" : "Designs & Arts Club logo"}
            width={637}
            height={574}
            sizes="(max-width: 600px) 96px, 140px"
            className="club-brand-logo"
          />
        </div>
        <div>
          <span className="eyebrow">
            {rtl
              ? "نادي التصاميم والفنون بجامعة أم القرى"
              : "DESIGNS & ARTS CLUB · UMM AL-QURA UNIVERSITY"}
          </span>
          <p>{t.about}</p>
        </div>
        <Link
          href="/club"
          className="about-link"
          aria-label={rtl ? "تعرّف على النادي" : "About the Club"}
          title={rtl ? "تعرّف على النادي" : "About the Club"}
        >
          <span>{rtl ? "تعرّف على النادي" : "About the Club"}</span>
          <svg
            viewBox="0 0 24 24"
            width="22"
            height="22"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M7 17 17 7" />
            <path d="M8 7h9v9" />
          </svg>
        </Link>
      </section>
    </main>
  );
}
