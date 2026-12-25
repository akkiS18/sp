/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['localhost'],
  },
  // The old hidden downloads page: staff still have this link.
  async redirects() {
    return [{ source: '/apps/202c0944ea', destination: '/store', permanent: true }]
  },
}

module.exports = nextConfig
