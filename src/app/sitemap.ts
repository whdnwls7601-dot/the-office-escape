import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/lib/data/blog-posts";
import { SITE_URL } from "@/lib/constants/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ["", "/about", "/blog", "/contact", "/privacy", "/terms"];

  const blogPages = BLOG_POSTS.map((post) => `/blog/${post.slug}`);

  return [...staticPages, ...blogPages].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
