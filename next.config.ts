import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML export so the site can be served free from GitHub Pages.
  output: "export",
  images: { unoptimized: true },
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
