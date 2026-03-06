/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  // disable React Compiler to avoid requiring babel-plugin-react-compiler
  reactCompiler: false,
  // Hide the Next.js dev indicator badge ("N") in the corner
  devIndicators: false,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
      {
        protocol: 'http',
        hostname: '**',
      },
    ],
  },
};

export default nextConfig;
