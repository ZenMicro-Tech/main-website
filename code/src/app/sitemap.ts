import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { SITE_URL } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/services/`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/about-us/`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/contact-us/`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/blog/`, changeFrequency: "weekly", priority: 0.5 },
  ];

  const posts: MetadataRoute.Sitemap = getAllPosts().map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}/`,
    lastModified: post.date,
    changeFrequency: "yearly",
    priority: 0.4,
  }));

  return [...pages, ...posts];
}
