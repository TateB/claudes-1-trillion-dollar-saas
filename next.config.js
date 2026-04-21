/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  basePath: process.env.NODE_ENV === 'production' ? '/claudes-1-trillion-dollar-saas' : '',
  assetPrefix: process.env.NODE_ENV === 'production' ? '/claudes-1-trillion-dollar-saas/' : '',
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
}

module.exports = nextConfig
