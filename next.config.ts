import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  allowedDevOrigins: [
    "preview-chat-9f49f716-d50c-4046-a6e7-f61ace708584.space-z.ai",
  ],
};

export default nextConfig;