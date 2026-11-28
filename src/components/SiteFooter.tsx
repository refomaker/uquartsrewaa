"use client";

import Image from "next/image";
import { useSitePreferences } from "@/components/ThemeProvider";
import { FooterContactLinks } from "@/components/FooterContactLinks";

export function SiteFooter() {
  const { lang, theme } = useSitePreferences();
  const ar = lang === "ar";
  const copyright =
    "© 2026 Created, launched & managed by Refal Abdullsalam · Artwork belongs to its creators.";

  return (
    <footer className={`footer footer-contact-row ${theme}`} lang={lang} dir="ltr">
      <div className="footer-decoration-clip" aria-hidden="true" />
      <div className="footer-top-row">
        <Image
          src="/logos/university-horizontal-white.png"
          alt={ar ? "شعار جامعة أم القرى" : "Umm Al-Qura University logo"}
          width={1532}
          height={640}
          sizes="(max-width: 600px) 112px, 160px"
          className="footer-university-logo"
        />
        <FooterContactLinks lang={lang} />
      </div>
      <span className="footer-copyright" lang="en" dir="ltr">
        {copyright}
      </span>
    </footer>
  );
}
