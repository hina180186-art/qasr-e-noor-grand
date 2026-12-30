import type { MetadataRoute } from "next";
import { venueConfig } from "@/config/venueConfig";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const base = venueConfig.siteUrl.replace(/\/$/, "");
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: `${base}/sitemap.xml`,
  };
}
