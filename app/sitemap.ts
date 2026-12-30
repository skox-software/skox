import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/plan", "/services/review", "/services/tools", "/services/training", "/pricing", "/examples", "/isp", "/about", "/chat", "/terms", "/privacy"].map((path) => ({ url: `${site.url}${path}` }));
}
