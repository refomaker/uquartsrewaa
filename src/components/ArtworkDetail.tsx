'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { Artwork } from '@/lib/types';
import { useSitePreferences } from '@/components/ThemeProvider';

const mediumLabelsAr: Record<string, string> = {
  'Oil on canvas': 'ألوان زيتية على قماش',
  'Acrylic and collage': 'أكريليك وكولاج',
  'Digital photography': 'تصوير رقمي',
  'Watercolor on paper': 'ألوان مائية على ورق',
  'Ink on paper': 'حبر على ورق',
  'Acrylic on canvas': 'أكريليك على قماش',
  'Print and collage': 'طباعة وكولاج',
  'Woven fibers': 'ألياف منسوجة',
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
  const { lang, theme } = useSitePreferences();
  const ar = lang === 'ar';
  const secondaryLang = ar ? 'en' : 'ar';
  const medium = ar ? mediumLabelsAr[a.medium] ?? a.medium : a.medium;
  const mediumLang = ar && mediumLabelsAr[a.medium] ? 'ar' : 'en';
  const primaryTitle = ar ? a.title_ar : a.title_en || a.title_ar;
  const primaryTitleLang = ar || !a.title_en ? 'ar' : 'en';
  const secondaryTitle = ar ? a.title_en : '';
  const primaryDescription = ar ? a.description_ar : a.description_en || a.description_ar;
  const primaryDescriptionLang = ar || !a.description_en ? 'ar' : 'en';
  const secondaryDescription = ar ? a.description_en : '';
  const primaryArtist = ar ? a.artist_ar : a.artist_en || a.artist_ar;
  const primaryArtistLang = ar || !a.artist_en ? 'ar' : 'en';
  const secondaryArtist = ar ? a.artist_en : '';

  return (
    <main className={`site ${theme}`} dir={ar ? 'rtl' : 'ltr'} lang={lang}>
      <article className="detail">
        <div className="detail-image">
          <Image
            src={a.image_url}
            alt={ar ? `صورة العمل الفني: ${a.title_ar}` : `Artwork: ${a.title_en || a.title_ar}`}
            width={a.image_width ?? 1200}
            height={a.image_height ?? 900}
            priority
            sizes="(max-width: 800px) 100vw, 70vw"
          />
        </div>
        <div className="detail-info">
          <span className="eyebrow" lang="en" dir="ltr">{a.id}</span>
          <h1 lang={primaryTitleLang} dir={primaryTitleLang === 'ar' ? 'rtl' : 'ltr'}>
            {primaryTitle}
          </h1>
          {secondaryTitle && (
            <p className="detail-en" lang={secondaryLang} dir={ar ? 'ltr' : 'rtl'}>
              {secondaryTitle}
            </p>
          )}
          {primaryArtist && (
            <p className="detail-artist">
              <span lang={primaryArtistLang} dir={primaryArtistLang === 'ar' ? 'rtl' : 'ltr'}>
                {primaryArtist}
              </span>
              {secondaryArtist && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="detail-secondary" lang={secondaryLang} dir={ar ? 'ltr' : 'rtl'}>
                    {secondaryArtist}
                  </span>
                </>
              )}
            </p>
          )}
          <div className="detail-description">
            {primaryDescription && (
              <p lang={primaryDescriptionLang} dir={primaryDescriptionLang === 'ar' ? 'rtl' : 'ltr'}>
                {primaryDescription}
              </p>
            )}
            {secondaryDescription && (
              <p className="detail-secondary" lang={secondaryLang} dir={ar ? 'ltr' : 'rtl'}>
                {secondaryDescription}
              </p>
            )}
          </div>
          <dl className="facts">
            {medium && (
              <div>
                <dt>{ar ? 'الخامة' : 'Medium'}</dt>
                <dd lang={mediumLang} dir={mediumLang === 'ar' ? 'rtl' : 'ltr'}>{medium}</dd>
              </div>
            )}
            {a.year && <div><dt>{ar ? 'السنة' : 'Year'}</dt><dd>{a.year}</dd></div>}
            {a.dimensions && <div><dt>{ar ? 'الأبعاد' : 'Dimensions'}</dt><dd lang="en" dir="ltr">{a.dimensions}</dd></div>}
          </dl>
        </div>
      </article>
      {(previous || next) && (
        <nav
          className="artwork-navigation"
          dir={ar ? 'rtl' : 'ltr'}
          aria-label={ar ? 'التنقل بين الأعمال الفنية' : 'Navigate between artworks'}
        >
          {previous ? (
            <Link
              className="artwork-nav-link artwork-nav-link--previous"
              href={`/rewaa/art/${previous.id}`}
              aria-label={ar ? `العمل السابق: ${previous.title_ar}` : `Previous artwork: ${previous.title_en || previous.title_ar}`}
            >
              <span className="artwork-nav-label">{ar ? 'العمل السابق' : 'Previous artwork'}</span>
              <strong lang={ar ? 'ar' : 'en'} dir={ar ? 'rtl' : 'ltr'}>
                {ar ? previous.title_ar : previous.title_en || previous.title_ar}
              </strong>
              <span className="artwork-nav-id" lang="en" dir="ltr">{previous.id}</span>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </Link>
          ) : <span aria-hidden="true" />}
          {next ? (
            <Link
              className="artwork-nav-link artwork-nav-link--next"
              href={`/rewaa/art/${next.id}`}
              aria-label={ar ? `العمل التالي: ${next.title_ar}` : `Next artwork: ${next.title_en || next.title_ar}`}
            >
              <span className="artwork-nav-label">{ar ? 'العمل التالي' : 'Next artwork'}</span>
              <strong lang={ar ? 'ar' : 'en'} dir={ar ? 'rtl' : 'ltr'}>
                {ar ? next.title_ar : next.title_en || next.title_ar}
              </strong>
              <span className="artwork-nav-id" lang="en" dir="ltr">{next.id}</span>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </Link>
          ) : <span aria-hidden="true" />}
        </nav>
      )}
      {related.length > 0 && (
        <section className="related">
          <h2>{ar ? 'أعمال أخرى' : 'Related works'} <span lang="en" dir="ltr">MORE FROM THE ARCHIVE</span></h2>
          <div className="related-grid">
            {related.map((x) => (
              <Link className="art-card related-card" href={`/rewaa/art/${x.id}`} key={x.id}>
                <div className="art-image">
                  <Image
                    src={x.thumbnail_url || x.image_url}
                    alt={ar ? x.title_ar : x.title_en || x.title_ar}
                    width={1200}
                    height={900}
                    sizes="(max-width: 700px) 100vw, 33vw"
                  />
                  <span className="art-id" lang="en" dir="ltr">{x.id}</span>
                  <span className="art-arrow" aria-hidden="true"><svg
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
                  </svg></span>
                </div>
                <div className="art-meta">
                  {x.medium && (
                    <span className="art-category">
                      <span lang={ar && mediumLabelsAr[x.medium] ? 'ar' : 'en'} dir={ar && mediumLabelsAr[x.medium] ? 'rtl' : 'ltr'}>
                        {ar ? mediumLabelsAr[x.medium] ?? x.medium : x.medium}
                      </span>
                    </span>
                  )}
                  <h3 lang={ar || !x.title_en ? 'ar' : 'en'} dir={ar || !x.title_en ? 'rtl' : 'ltr'}>
                    {ar ? x.title_ar : x.title_en || x.title_ar}
                  </h3>
                  {(ar ? x.artist_ar : x.artist_en || x.artist_ar) && (
                    <p lang={ar || !x.artist_en ? 'ar' : 'en'} dir={ar || !x.artist_en ? 'rtl' : 'ltr'}>
                      {ar ? 'الفنان' : 'Artist'} / {ar ? x.artist_ar : x.artist_en || x.artist_ar}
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
