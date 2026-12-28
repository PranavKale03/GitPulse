import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Card images are kept out of search by a header in next.config.ts. Blocking /api here
// would also stop crawlers seeing the cards on our own pages.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE_URL}/sitemap.xml` };
}
