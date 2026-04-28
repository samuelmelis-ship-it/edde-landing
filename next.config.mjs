/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "edde-prod.s3.us-east-1.amazonaws.com" },
      { protocol: "https", hostname: "edde.ai" },
    ],
  },
};

export default nextConfig;
