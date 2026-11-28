"use client";

import Image from "next/image";
import Link from "next/link";
import { LocalizedMetadata } from "@/components/LocalizedMetadata";
import { useSitePreferences } from "@/components/ThemeProvider";
import { getLocalizedText } from "@/lib/localization";

const copy = {
  title_ar: "عن رواء",
  title_en: "About Rewaa",
  paragraphOne_ar:
    "رواء ملتقى إبداعي ينظّمه نادي التصاميم والفنون بجامعة أم القرى، ويجمع المواهب الفنية والأندية الطلابية في مساحة تحتفي بالتعلّم والإنتاج الفني والتواصل المهني.",
  paragraphOne_en:
    "Rewaa is a creative gathering organized by the Designs & Arts Club at Umm Al-Qura University. It brings together artistic talents and student clubs in a space that celebrates learning, artistic production, and professional exchange.",
  paragraphTwo_ar:
    "على مدى خمسة أيام، يخوض الزوار تجربة متنوعة تشمل المعرض الفني الرئيسي، وورش العمل، ومختبر الأفكار، والمعرض الحي، إلى جانب المسابقات الفنية والتجارب التفاعلية التي تعزّز التعاون وتبادل الخبرات، وتتيح للمبدعين عرض أعمالهم ومشاركة أفكارهم.",
  paragraphTwo_en:
    "Over five days, visitors enjoy a varied experience that includes the main art exhibition, workshops, the Ideas Lab, live exhibitions, art competitions, and interactive experiences that encourage collaboration and the exchange of expertise, while giving creatives a place to present their work and share their ideas.",
  paragraphThree_ar:
    "ولا تتوقف حكاية رواء بانتهاء الفعالية؛ إذ يمتد أثر التجربة عبر أرشيف رقمي يوثّق الأعمال الفنية ويحفظها لتبقى متاحة للاكتشاف والعودة إليها.",
  paragraphThree_en:
    "Rewaa’s story does not end when the event is over. Its impact continues through a digital archive that documents and preserves artworks, keeping them available to discover and revisit.",
  clubName_ar: "نادي التصاميم والفنون",
  clubName_en: "Designs & Arts Club",
  clubOrganization_ar: "نادي التصاميم والفنون · جامعة أم القرى",
  clubOrganization_en: "Designs & Arts Club · Umm Al-Qura University",
  description_ar: "حكاية معرض رواء وأرشيفه الرقمي.",
  description_en: "The story of the Rewaa exhibition and its digital archive.",
  explore_ar: "استكشف الأرشيف",
  explore_en: "Explore the archive",
};

export default function AboutRewaaPage() {
  const { lang, theme } = useSitePreferences();
  const ar = lang === "ar";
  const dark = theme === "dark";
  const title = getLocalizedText(copy, "title", lang);

  return (
    <main className={`site ${theme}`} dir={ar ? "rtl" : "ltr"} lang={lang}>
      <LocalizedMetadata
        title_ar="حكاية رواء | معرض رواء"
        title_en="The Rewaa Story | Rewaa Exhibition"
        description_ar={copy.description_ar}
        description_en={copy.description_en}
      />
      <section className="about-page">
        <h1 className="about-title" aria-label={title.value}>
          <span aria-hidden="true">{ar ? "عن" : "About"}</span>
          <Image
            src={dark ? "/logos/rewaa-dark.png" : "/logos/rewaa-light.png"}
            alt=""
            width={dark ? 1054 : 1073}
            height={dark ? 1008 : 986}
            sizes="(max-width: 600px) 84vw, 520px"
            className="about-title-logo"
          />
        </h1>
        <p>{getLocalizedText(copy, "paragraphOne", lang).value}</p>
        <p>{getLocalizedText(copy, "paragraphTwo", lang).value}</p>
        <p>{getLocalizedText(copy, "paragraphThree", lang).value}</p>

        <div className="club-card">
          <Image
            src={`/logos/club-${ar ? "ar" : "en"}-${dark ? "white" : "light"}.png`}
            alt={ar ? "شعار نادي التصاميم والفنون" : "Designs & Arts Club logo"}
            width={637}
            height={574}
            sizes="(max-width: 600px) 96px, 140px"
            className="club-brand-logo"
          />
          <div>
            <b>{getLocalizedText(copy, "clubName", lang).value}</b>
            <span>{getLocalizedText(copy, "clubOrganization", lang).value}</span>
          </div>
        </div>

        <Link href="/" className="hero-cta">
          {ar ? copy.explore_ar : copy.explore_en}
          <span aria-hidden="true">↓</span>
        </Link>
      </section>
    </main>
  );
}
