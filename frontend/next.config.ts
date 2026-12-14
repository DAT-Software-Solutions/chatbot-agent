import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "http://pc4-chatbot-api:8000/api/:path*",
      },
    ];
  },
};

export default nextConfig;
