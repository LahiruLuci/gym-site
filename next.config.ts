import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // AVIF first (sharper at same weight), WebP fallback.
    formats: ["image/avif", "image/webp"],
    // Default device sizes plus 2560 so the mobile hero's portrait crop of a
    // landscape photo can download a candidate wide enough to stay sharp on
    // retina phones without jumping straight to 3840.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 2560, 3840],
    qualities: [75, 85],
  },
};

export default nextConfig;
