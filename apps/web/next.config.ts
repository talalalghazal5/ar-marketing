import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  transpilePackages: ["@workspace/ui"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatar.vercel.sh",
      },
      {
        protocol: "https",
        hostname: "placehold.co",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "gfniskluethzfojpjxom.supabase.co",
      },
      {
        protocol: "https",
        hostname: "api.ar-growth.com",
        pathname: "/storage/**",
      },
    ],
  },
}

export default nextConfig
