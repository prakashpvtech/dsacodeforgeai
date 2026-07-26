import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Vercel sets VERCEL=1 during the build. Surface it to the client so the editor can
  // grey out languages whose runtime does not exist on serverless (see lib/judge/languages.ts).
  env: {
    NEXT_PUBLIC_HOSTED_JUDGE: process.env.VERCEL ? "1" : "",
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains; preload',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
