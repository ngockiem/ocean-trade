import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  ...(isGithubPages
    ? {
        output: "export",
        trailingSlash: true,
      }
    : {}),
  images: isGithubPages
    ? {
        loader: "custom",
        loaderFile: "./lib/image-loader.ts",
      }
    : {
        formats: ["image/avif", "image/webp"],
        minimumCacheTTL: 60 * 60 * 24 * 30,
        remotePatterns: [],
      },
  eslint: {
    ignoreDuringBuilds: false,
  },
};

export default nextConfig;
