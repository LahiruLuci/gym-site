import type { MetadataRoute } from "next";
import { SITE } from "@/app/lib/site";
import { BLOG_POSTS } from "@/app/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/programs", "/blog", "/join", "/privacy", "/terms"];
  return [
    ...routes.map((route) => ({ url: `${SITE.url}${route}` })),
    ...BLOG_POSTS.map((post) => ({ url: `${SITE.url}/blog/${post.slug}` })),
  ];
}
