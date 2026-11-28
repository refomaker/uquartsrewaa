"use client";

import Link from "next/link";
import { LocalizedMetadata } from "@/components/LocalizedMetadata";
import { useSitePreferences } from "@/components/ThemeProvider";

export function NotFoundContent() {
  const { lang, theme } = useSitePreferences();
  const ar = lang === "ar";

  return (
    <main className={`site ${theme}`} dir={ar ? "rtl" : "ltr"} lang={lang}>
      <LocalizedMetadata
        title_ar="الصفحة غير متاحة"
        title_en="Page not found"
        description_ar="الصفحة المطلوبة غير متاحة في أرشيف رواء."
        description_en="The requested page is unavailable in the Rewaa archive."
      />
      <section className="not-found">
        <span className="eyebrow">
          {ar ? "404 · أرشيف الفنون بجامعة أم القرى" : "404 · UQU ARTS ARCHIVE"}
        </span>
        <h1>
          {ar ? "هذا العمل غير متاح" : "This artwork is unavailable"}
          <span className="gold-dot">.</span>
        </h1>
        <p>
          {ar
            ? "قد يكون الرابط غير صحيح أو لم يعد العمل منشوراً."
            : "The link may be invalid or the artwork may no longer be published."}
        </p>
        <Link href="/" className="hero-cta">
          {ar ? "العودة إلى الأرشيف" : "Back to archive"}
          <span aria-hidden="true">{ar ? "→" : "←"}</span>
        </Link>
      </section>
    </main>
  );
}
