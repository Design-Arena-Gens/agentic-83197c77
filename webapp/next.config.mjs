/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.daraz.com.bd",
      },
      {
        protocol: "https",
        hostname: "*.slatic.net",
      },
      {
        protocol: "https",
        hostname: "laz-img-cdn.alicdn.com",
      },
    ],
  },
};

export default nextConfig;
