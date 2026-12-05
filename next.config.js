/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // Include the 200px profile at 1x/2x and the maximum desktop job card at 1x.
    imageSizes: [16, 32, 48, 64, 96, 128, 200, 256, 384, 400, 536],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
};

module.exports = nextConfig;
