import path from 'node:path';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // reactStrictMode: true,
  transpilePackages: ['@hlt/react-component-library'],
  turbopack: {
    root: path.join(__dirname, '..'),
  },
  images: {
    remotePatterns: [
      new URL('https://placehold.co/**'), //For demo only
    ],
  },
  experimental: {
    turbopackFileSystemCacheForDev: false,
  },
};

export default nextConfig;
