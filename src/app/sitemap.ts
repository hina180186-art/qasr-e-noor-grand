import type { MetadataRoute } from "next";
import { venueConfig } from "@/config/venueConfig";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = venueConfig.siteUrl.replace(/\/$/, "");
  const lastModified = new Date("2026-12-30");

  return [
    {
      url: `${base}/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${base}/book/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];
}
