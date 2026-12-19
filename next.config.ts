import type { NextConfig } from "next";

export default function createNextConfig(
  phase: string
): NextConfig {
  const nextConfig: NextConfig = {
    experimental: {
      globalNotFound: true,
    },
    output: phase === "phase-development-server" ? undefined : "export",
    trailingSlash: true,
    images: {
      unoptimized: true,
      remotePatterns: [
        {
          protocol: "https",
          hostname: "res.cloudinary.com",
          pathname: "/**",
        },
        {
          protocol: "https",
          hostname: "images.unsplash.com",
          pathname: "/**",
        },
      ],
    },
  };

  return nextConfig;
}