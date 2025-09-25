import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Production optimizations
  output: 'standalone',
  compress: true,

  // Enable static file serving for PDF files
  async rewrites() {
    return [
      {
        source: '/pdfs/:path*',
        destination: '/public/pdfs/:path*',
      },
    ];
  },
  
  // Configure webpack for PDF files
  webpack: (config, { isServer }) => {
    // Handle PDF files
    config.module.rules.push({
      test: /\.pdf$/,
      type: 'asset/resource',
      generator: {
        filename: 'static/pdf/[name].[hash][ext]',
      },
    });

    return config;
  },
  
  // Optimize images and static assets
  images: {
    formats: ['image/webp', 'image/avif'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },

  // Turbopack configuration for better performance
  turbopack: {
    rules: {
      '*.pdf': {
        loaders: ['@vercel/turbopack-next/static'],
        as: '*',
      },
    },
  },
};

export default nextConfig;
