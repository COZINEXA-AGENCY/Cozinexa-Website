import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url.replace(/\/$/, "");
  const routes = [
    "",
    "/about",
    "/website",
    "/app-development",
    "/custom-software-development",
    "/services",
    "/services/web-development",
    "/project-grid",
    "/contact",
    "/privacy-policy",
    "/terms",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/project-grid" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/contact" || route === "/project-grid" ? 0.9 : 0.8,
  }));
}
