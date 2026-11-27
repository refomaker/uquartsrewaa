'use client';

import Image from 'next/image';
import { useSitePreferences } from '@/components/ThemeProvider';
import { FooterContactLinks } from '@/components/FooterContactLinks';

export function SiteFooter() {
  const { lang, theme } = useSitePreferences();
  const ar = lang === 'ar';

  return (
    <footer className={`footer footer-contact-row ${theme}`} lang={lang} dir={ar ? 'rtl' : 'ltr'}>
      <div className="footer-top-row">
        <Image
          src="/logos/university-horizontal-white.png"
          alt={ar ? 'شعار جامعة أم القرى' : 'Umm Al-Qura University logo'}
          width={1532}
          height={640}
          className="footer-university-logo"
        />
        <FooterContactLinks lang={lang} />
      </div>
      <span className="footer-copyright" lang="en" dir="ltr">
        © 2026 Created, launched &amp; managed by Refal Abdullsalam · Artwork belongs to its creators.
      </span>
    </footer>
  );
}
