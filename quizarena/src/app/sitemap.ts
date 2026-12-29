import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url.replace(/\/$/, "");
  const now = new Date();

  const publicRoutes = [
    "",
    "/subjects",
    "/subjects/mathematics",
    "/subjects/english",
    "/subjects/physics",
    "/subjects/biology",
    "/subjects/history",
    "/explore",
    "/arena",
  ];

  return publicRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}