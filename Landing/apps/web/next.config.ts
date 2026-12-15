import type { NextConfig } from 'next';

const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  transpilePackages: ['@fic/content', '@fic/ui'],
  images: { unoptimized: true },
  experimental: { globalNotFound: true },
};

export default config;
