import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["/", "/pt/", "/pondersec/", "/pt/pondersec/", "/resume/", "/pt/curriculo/"];
  return routes.map((route, index) => ({
    url: new URL(route, siteUrl).toString(),
    lastModified: new Date("2026-12-09"),
    changeFrequency: "monthly" as const,
    priority: index < 2 ? 1 : .8,
  }));
}
