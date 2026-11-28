import type { Metadata } from "next";

export const SITE_URL = process.env.PRODUCTION_SITE_URL || "https://www.uquarts.com";
export const SITE_NAME = "معرض رواء";
export const SITE_TITLE = "نادي التصاميم والفنون - معرض رواء";
export const SITE_DESCRIPTION = "الأرشيف الفني لمعرض رواء ونادي التصاميم والفنون بجامعة أم القرى.";
export const TITLE_TEMPLATE = "%s | معرض رواء";

type ShareImage = { url: string; alt: string };

const DEFAULT_SHARE_IMAGE: ShareImage = {
  url: "/club-social-card.png",
  alt: "شعار نادي التصاميم والفنون",
};

// Child segments replace openGraph/twitter wholesale, so provide a default image here.
export function shareMetadata(
  title: string,
  description: string,
  {
    type = "website",
    image = DEFAULT_SHARE_IMAGE,
  }: { type?: "website" | "article"; image?: ShareImage } = {},
): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      type,
      title,
      description,
      siteName: SITE_NAME,
      locale: "ar_SA",
      alternateLocale: "en_US",
      images: [image],
    },
    twitter: { card: "summary_large_image", site: "@uquarts", title, description, images: [image] },
  };
}
