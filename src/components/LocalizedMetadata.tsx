'use client';

import { useLayoutEffect } from 'react';
import { useSitePreferences } from '@/components/ThemeProvider';
import { getLocalizedText } from '@/lib/localization';

type LocalizedMetadataProps = {
  title_ar: string;
  title_en: string;
  description_ar: string;
  description_en: string;
  siteName_ar?: string;
  siteName_en?: string;
  imageAlt_ar?: string;
  imageAlt_en?: string;
};

function setMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.append(element);
  }

  if (element.content !== content) element.content = content;
}

export function LocalizedMetadata(props: LocalizedMetadataProps) {
  const { lang } = useSitePreferences();
  const title = getLocalizedText(props, 'title', lang).value;
  const description = getLocalizedText(props, 'description', lang).value;
  const siteName = getLocalizedText(
    {
      siteName_ar: props.siteName_ar ?? 'معرض رواء',
      siteName_en: props.siteName_en ?? 'Rewaa Exhibition',
    },
    'siteName',
    lang,
  ).value;
  const imageAlt = getLocalizedText(
    {
      imageAlt_ar: props.imageAlt_ar ?? title,
      imageAlt_en: props.imageAlt_en ?? title,
    },
    'imageAlt',
    lang,
  ).value;

  useLayoutEffect(() => {
    const applyLocalizedMetadata = () => {
      if (document.title !== title) document.title = title;
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

      setMeta('name', 'description', description);
      setMeta('property', 'og:title', title);
      setMeta('property', 'og:description', description);
      setMeta('property', 'og:site_name', siteName);
      setMeta('property', 'og:locale', lang === 'ar' ? 'ar_SA' : 'en_US');
      setMeta('property', 'og:image:alt', imageAlt);
      setMeta('name', 'twitter:title', title);
      setMeta('name', 'twitter:description', description);
      setMeta('name', 'twitter:image:alt', imageAlt);
      document.querySelectorAll('meta[property="og:locale:alternate"]').forEach((element) => element.remove());
    };

    applyLocalizedMetadata();
    const observer = new MutationObserver(applyLocalizedMetadata);
    observer.observe(document.head, { childList: true, subtree: true, attributes: true });

    return () => observer.disconnect();
  }, [description, imageAlt, lang, siteName, title]);

  return null;
}
