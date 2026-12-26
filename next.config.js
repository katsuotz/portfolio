const { networkInterfaces } = require('node:os')

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  reactStrictMode: false,
  allowedDevOrigins:
    process.env.NODE_ENV === 'development'
      ? (networkInterfaces().Tailscale ?? [])
          .filter(({ family }) => family === 'IPv4')
          .map(({ address }) => address)
      : [],

  images: {
    unoptimized: true,
  },

  productionBrowserSourceMaps: false,
  typescript: {
    ignoreBuildErrors: true,
  },

  turbopack: {},
}

module.exports = nextConfig
