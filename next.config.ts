import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "newsa.ntplstaging.com" },
      { protocol: "https", hostname: "www.sauna.ca" },
      { protocol: "https", hostname: "cdn-ilcbijp.nitrocdn.com" },
      { protocol: "https", hostname: "s.ntplstaging.com" },
    ],
    // Enable Next.js Image Optimization for better performance
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
};

export default nextConfig;
