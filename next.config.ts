import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Serve /public files as-is. Do not run them through the Image Optimization service.
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/cylinders/flexible-packaging-rollers",
        destination: "/product/rotogravure-cylinders",
        permanent: true,
      },
      { source: "/cylinders/security-cylinders", destination: "/product/anti-counterfeit-cylinders", permanent: true },
      { source: "/cylinders/wooden-texture-rollers", destination: "/product", permanent: true },
      { source: "/cylinders/marble-grain-rollers", destination: "/product", permanent: true },
      { source: "/cylinders/heat-transfer-rollers", destination: "/product", permanent: true },
      { source: "/cylinders/ceramic-rollers", destination: "/product", permanent: true },
      { source: "/cylinders/:slug", destination: "/product/:slug", permanent: true },
      { source: "/cylinders", destination: "/product", permanent: true },
      { source: "/plant", destination: "/contact", permanent: true },
    ];
  },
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
