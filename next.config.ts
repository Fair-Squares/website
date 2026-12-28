// next.config.ts
import { NextConfig } from 'next';
import bundleAnalyzer from '@next/bundle-analyzer';

const nextConfig: NextConfig = {
  // Keep this project self-contained when it lives under a parent directory
  // that also has a lockfile.
  outputFileTracingRoot: process.cwd(),

  // Image optimization settings
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 86400, // 24 hours
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  // Performance optimizations
  reactStrictMode: true,

  // Automatic memoization of components (stable since Next.js 16)
  reactCompiler: true,

  experimental: {
    // Improved caching for navigation
    staleTimes: {
      dynamic: 30, // 30 seconds for dynamic content
      static: 180, // 3 minutes for static content
    },
    // Performance monitoring
    webVitalsAttribution: ['CLS', 'FCP', 'INP', 'LCP', 'TTFB'],
  },

  // Compiler optimizations
  compiler: {
    // Strip console statements in production, but keep console.error so
    // error.tsx and client error paths still report
    removeConsole:
      process.env.NODE_ENV === 'production' ? { exclude: ['error'] } : false,
  },

  // Network and caching
  compress: true,
  poweredByHeader: false,
  generateEtags: true,

  // URL configuration
  trailingSlash: false,

  // Redirects for backward compatibility
  redirects: async () => {
    return [
      {
        source: '/how',
        destination: '/how-it-works',
        permanent: true, // 301 redirect for SEO
      },
      {
        // The technical-docs page was removed with the docs site; the
        // whitepaper is the canonical deep-dive now
        source: '/docs',
        destination: '/whitepaper',
        permanent: true,
      },
    ];
  },

  // Production browser source maps (disable for smaller builds)
  productionBrowserSourceMaps: false,

  // Security and performance headers
  headers: async () => {
    return [
      {
        source: '/manifest.json',
        headers: [
          {
            key: 'Content-Type',
            value: 'application/manifest+json',
          },
        ],
      },
      {
        source: '/(.*)',
        headers: [
          // Minimal security headers (removed XSS protection that can block iframes)
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          // Performance headers
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
        ],
      },
      // Cache static assets longer (Next.js already serves /_next/static as immutable)
      {
        source: '/images/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable', // 1 year
          },
        ],
      },
    ];
  },
}

// Enable bundle analyzer when ANALYZE=true (requires a webpack build:
// `npm run analyze` uses `next build --webpack`)
let finalConfig = nextConfig;

if (process.env.ANALYZE === 'true') {
  const withBundleAnalyzer = bundleAnalyzer({
    enabled: true,
  });
  finalConfig = withBundleAnalyzer(nextConfig);
}

export default finalConfig;
