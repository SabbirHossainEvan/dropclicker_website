/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  async rewrites() {
    return [
      {
        // Proxy requests from frontend /api/:path* to backend :path*
        // Very important for SaaS to avoid CORS and hide the backend IP
        source: '/api/:path*',
        destination: process.env.NEXT_PUBLIC_BACKEND_URL ? `${process.env.NEXT_PUBLIC_BACKEND_URL}/:path*` : 'http://localhost:5000/:path*',
      },
    ];
  },
};

export default nextConfig;
