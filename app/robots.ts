import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  return {
    // /concepts holds private, unapproved client mockups. It isn't blocked here on
    // purpose: a crawler has to load a page to see the noindex header that
    // next.config.ts sends, and a blocked page can still be listed by its address.
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/review/booked"],
    },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
