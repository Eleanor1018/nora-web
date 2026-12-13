import type { NextConfig } from 'next'

const rawBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ''
const basePath = rawBasePath.endsWith('/') ? rawBasePath.slice(0, -1) : rawBasePath

const nextConfig: NextConfig = {
  output: 'export',
  ...(basePath ? { basePath, assetPrefix: basePath, trailingSlash: true } : {}),
  devIndicators: false,
  images: {
    unoptimized: true,
  },
}

export default nextConfig
