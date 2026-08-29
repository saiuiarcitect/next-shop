import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    formats: ['image/avif', 'image/webp'], // Ensures WebP conversion
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.dummyjson.com', // Replace with your API image domain
        port: '',
        pathname: '/**', // Matches all paths from this domain
      },
    ],
  },
};

export default nextConfig;
