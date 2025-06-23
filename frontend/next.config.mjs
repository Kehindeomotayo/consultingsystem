/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: `${process.env.BACKEND_REWRITE_URL || 'http://localhost:3001'}/api/:path*`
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
