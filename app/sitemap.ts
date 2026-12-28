import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const PATHS = ["/", "/docs", "/docs/getting-started", "/docs/themes", "/docs/api", "/docs/faq", "/privacy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({ url: new URL(path, SITE_URL).href }));
}
