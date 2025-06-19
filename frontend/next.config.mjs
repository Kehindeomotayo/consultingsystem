/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: `${process.env.BACKEND_REWRITE_URL}/api/:path*`, // Proxy to backend
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: process.env.BACKEND_IMAGE_HOST || 'localhost',
        port: process.env.BACKEND_IMAGE_PORT || '3001',
        pathname: '/uploads/avatars/**',
      },
    ],
  },
};

export default nextConfig;
