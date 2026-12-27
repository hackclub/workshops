import type { NextConfig } from 'next'
import { oldAddresses } from './src/lib/old-addresses.mjs'
import { redirects } from './src/lib/redirects.mjs'

const config: NextConfig = {
  trailingSlash: true, // the addresses the guides already have: /guides/dodge/
  poweredByHeader: false,
  agentRules: false, // no AGENTS.md written into the repo by `bun run dev`
  outputFileTracingExcludes: { '*': ['public/**', 'src/content/**'] }, // every page is made at build time, so a server needs none of it
  outputFileTracingIncludes: {
    '/preview/**': ['src/lib/code-theme/*'],
    '/external-preview/**': ['src/lib/code-theme/*']
  }, // except previews, which colour code
  experimental: { optimizePackageImports: ['kubai-icons', 'kubai-icons/line'] },
  images: {
    // Only pictures on our CDN are resized (src/lib/images.ts). Pictures there never change, so a smaller copy is kept a month.
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.hackclub.com', pathname: '/**' }
    ],
    deviceSizes: [640, 828, 1200, 1600],
    imageSizes: [384],
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60 * 60 * 24 * 31
  },
  redirects: async () => [
    // Old guide addresses (src/lib/redirects.mjs). Links people shared years ago keep working.
    ...Object.entries(redirects).map(([source, destination]) => ({
      source,
      destination:
        destination.endsWith('/') || destination.includes('#')
          ? destination
          : `${destination}/`,
      permanent: true
    })),
    // Where guides lived on workshops.hackclub.com and jams.hackclub.com.
    ...oldAddresses().map(r => ({ ...r, permanent: true })),
    // A guide's finished project is a small site of its own in public/demos.
    {
      source: '/demos/:name',
      destination: '/demos/:name/index.html',
      permanent: true
    },
    {
      source: '/sitemap-index.xml',
      destination: '/sitemap.xml',
      permanent: true
    },
    { source: '/sitemap-0.xml', destination: '/sitemap.xml', permanent: true },
    // What workshops.hackclub.com also answered.
    {
      source: '/conduct',
      has: [
        { type: 'query', key: 'lang', value: '(?<lang>(?!english)[a-z]+)' }
      ],
      destination: '/conduct/:lang/',
      permanent: true
    },
    {
      source: '/content/:path*',
      destination:
        'https://raw.githubusercontent.com/hackclub/hackclub/main/:path*',
      permanent: false
    }
  ],
  // A page's Markdown: /guides/dodge.md next to /guides/dodge/ (src/app/md).
  rewrites: async () => [
    { source: '/:path*.md', destination: '/md/:path*.md' },
    // The API of workshops.hackclub.com, for the sites that read it.
    { source: '/api/workshops', destination: '/workshops.json' },
    { source: '/api/guides', destination: '/api/guides.json' },
    {
      source: '/api/conduct-languages',
      destination: '/api/conduct-languages.json'
    },
    {
      source: '/api/locales',
      has: [{ type: 'query', key: 'slug', value: '(?<slug>[\\w-]+)' }],
      destination: '/api/locales/:slug.json'
    },
    { source: '/api/patterns/:slug', destination: '/api/patterns/:slug.svg' }
  ],
  headers: async () => [
    {
      source: '/api/:path*',
      headers: [
        { key: 'Access-Control-Allow-Origin', value: '*' },
        { key: 'Access-Control-Allow-Methods', value: 'GET, HEAD' },
        {
          key: 'Cache-Control',
          value:
            'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400'
        }
      ]
    },
    {
      // A preview shows someone's unfinished Markdown from GitHub, so nothing in it may run here, show another site in a
      // frame, or send the reader somewhere else by itself (sandbox also stops a <meta> refresh).
      source: '/:kind(preview|external-preview)/:path*',
      headers: [
        {
          key: 'Content-Security-Policy',
          value:
            "sandbox allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation; script-src 'none'; frame-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'self'"
        },
        { key: 'X-Robots-Tag', value: 'noindex' }
      ]
    }
  ]
}

export default config
