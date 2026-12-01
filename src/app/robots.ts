import type { MetadataRoute } from "next";
import { PLACEHOLDER_MODE, site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  if (PLACEHOLDER_MODE) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
