/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  transpilePackages: [
    '@vercel/geistcn',
    '@vercel/geist-test-utils',
    '@vercel/next-themes',
  ],
  experimental: {
    cssChunking: 'strict',
  },
  modularizeImports: {
    '@vercel/geistcn/components': {
      transform: '@vercel/geist/components/{{ kebabCase member }}',
      skipDefaultConversion: true,
    },
    '@vercel/geistcn/logos': {
      transform: '@vercel/geist/logos/{{ kebabCase member }}',
      skipDefaultConversion: true,
    },
  },
}

export default nextConfig
