
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/main",
  assetPrefix: "/main/",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
