import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/pricing", "/examples", "/about", "/chat", "/terms", "/privacy"].map((path) => ({ url: `${site.url}${path}` }));
}
