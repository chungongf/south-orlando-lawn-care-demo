import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/south-orlando-lawn-care-demo",
  assetPrefix: "/south-orlando-lawn-care-demo/",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
