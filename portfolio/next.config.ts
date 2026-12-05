import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  allowedDevOrigins: ["127.0.0.1"],
  images: {
    unoptimized: true,
  },
  experimental: {
    // Il CSS della home (~70 KB, ~12 KB compresso) arriva insieme all'HTML: niente richiesta bloccante.
    inlineCss: true,
  },
};

export default nextConfig;
