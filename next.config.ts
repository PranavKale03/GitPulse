import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cards are images of people's data, one per username: keep them out of search results.
  headers: async () => [{ source: "/api/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex" }] }],
};

export default nextConfig;
