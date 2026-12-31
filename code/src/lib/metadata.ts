import type { Metadata } from "next";
import { SITE_URL } from "@/lib/content";

export const ogImage = {
  url: "/logoSquare.png",
  width: 1200,
  height: 1116,
  alt: "ZenMicro Logo",
};

// Next.js replaces the layout's openGraph and twitter objects rather than
// merging them, so each page has to provide the full set.
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const socialTitle = `${title} | ZenMicro`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: socialTitle,
      description,
      url: `${SITE_URL}${path}`,
      siteName: "ZenMicro",
      images: [ogImage],
      type: "website",
    },
    twitter: {
      card: "summary",
      title: socialTitle,
      description,
      images: [ogImage],
    },
  };
}
