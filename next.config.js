/** @type {import('next').NextConfig} */
const nextConfig = {
  // Produce a self-contained server bundle for a small Docker runtime image.
  output: 'standalone',
  reactStrictMode: true,
}

module.exports = nextConfig
