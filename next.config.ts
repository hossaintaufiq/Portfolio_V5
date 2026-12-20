import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 90 keeps the small text in product screenshots readable.
  images: { qualities: [75, 90] },
};

export default nextConfig;
