"use client";

import Image from "next/image";
import Link from "next/link";
import { LocalizedMetadata } from "@/components/LocalizedMetadata";
import { useSitePreferences } from "@/components/ThemeProvider";
import { getLocalizedText } from "@/lib/localization";

const clubCopy = {
  title_ar: "عن النادي",
  title_en: "About the Designs & Arts Club",
  description_ar: "نادي التصاميم والفنون بجامعة أم القرى.",
  description_en: "About the Designs & Arts Club at Umm Al-Qura University.",
  about_ar:
    "نادي التصاميم والفنون هو نادٍ إبداعي تابع لكلية التصاميم والفنون بجامعة أم القرى، يسعى إلى فتح مساحات لاكتشاف المواهب وصقل القدرات وتطوير الأفكار. نؤمن بأن الإبداع ليس حكرًا على الفنانين أو الرسامين أو المصممين، بل هو قدرة كامنة في كل شخص، تتجلى في طريقة تفكيره وأفكاره ورؤيته للعالم. ومن هذا المنطلق، نمنح كل فرد فرصة للتعبير عن أفكاره وتحويلها إلى أثر ملموس.",
  about_en:
    "The Designs & Arts Club is a creative club affiliated with the College of Design and Arts at Umm Al-Qura University. It seeks to open spaces where people can discover their talents, refine their abilities, and develop ideas. We believe creativity belongs not only to artists, painters, or designers, but is a capacity within everyone, reflected in the way they think, form ideas, and see the world. With this in mind, we give each person the opportunity to express their ideas and turn them into tangible impact.",
  identity_ar:
    "ينظّم نادي التصاميم والفنون معرض رواء وأرشيفه الرقمي؛ ورواء هو هوية المعرض الفني والأرشيف.",
  identity_en:
    "The Designs & Arts Club organizes the Rewaa exhibition and its digital archive. Rewaa is the identity of the art exhibition and archive.",
};

export default function ClubPage() {
  const { lang, theme } = useSitePreferences();
  const dark = theme === "dark";
  const ar = lang === "ar";
  const title = getLocalizedText(clubCopy, "title", lang);
  const about = getLocalizedText(clubCopy, "about", lang);
  const identity = getLocalizedText(clubCopy, "identity", lang);

  return (
    <main className={`site ${theme}`} dir={ar ? "rtl" : "ltr"} lang={lang}>
      <LocalizedMetadata
        title_ar="عن النادي | معرض رواء"
        title_en="About the Club | Rewaa Exhibition"
        description_ar={clubCopy.description_ar}
        description_en={clubCopy.description_en}
      />
      <section className="about-page club-page">
        <h1 className="club-title" aria-label={title.value}>
          <span aria-hidden="true">{ar ? "عن" : "About"}</span>
          <Image
            src={dark ? "/logos/club-ar-title-white.png" : "/logos/club-ar-title-light.png"}
            alt={ar ? "شعار نادي التصاميم والفنون" : "Designs & Arts Club logo"}
            width={2619}
            height={573}
            sizes="(max-width: 600px) 82vw, 480px"
            className="club-title-logo"
          />
        </h1>
        <p className="club-description" lang={about.language} dir={about.direction}>
          {about.value}
        </p>

        <aside className="club-identity">
          <Image
            src={`/logos/club-${ar ? "ar" : "en"}-${dark ? "white" : "light"}.png`}
            alt={ar ? "شعار نادي التصاميم والفنون" : "Designs & Arts Club logo"}
            width={637}
            height={574}
            sizes="(max-width: 600px) 96px, 140px"
            className="club-brand-logo"
          />
          <p lang={identity.language} dir={identity.direction}>
            {identity.value}
          </p>
        </aside>
      </section>
    </main>
  );
}
