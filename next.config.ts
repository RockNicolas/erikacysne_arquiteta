import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    // Mesmas larguras de src/lib/image-widths.json
    deviceSizes: [640, 828, 1080, 1600],
    imageSizes: [384],
  },
};

export default nextConfig;
