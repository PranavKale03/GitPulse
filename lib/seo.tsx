import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

// Local and preview builds show their own share image: the live site may not have it yet.
const imageHost =
  process.env.NODE_ENV === "development" ? `http://localhost:${process.env.PORT || 3000}`
  : process.env.VERCEL_ENV === "preview" ? `https://${process.env.VERCEL_URL}`
  : SITE_URL;

const image = {
  url: `${imageHost}/opengraph-image.png`,
  width: 1200,
  height: 630,
  alt: "GitPulse: put your GitHub on your profile",
};

/** Next replaces `openGraph` whole instead of merging it, so every page states all of its own. */
export function pageMeta(path: string, title: string, description: string): Metadata {
  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: "GitPulse", locale: "en_US", type: "website", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export function JsonLd({ data }: { data: object }) {
  const json = JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export function DocsBreadcrumb({ name, path }: { name: string; path: string }) {
  const items = [["GitPulse", "/"], ["Docs", "/docs"], [name, path]];
  return (
    <JsonLd
      data={{
        "@type": "BreadcrumbList",
        itemListElement: items.map(([label, href], i) => ({
          "@type": "ListItem", position: i + 1, name: label, item: new URL(href, SITE_URL).href,
        })),
      }}
    />
  );
}
