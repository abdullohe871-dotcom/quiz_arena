import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // JSON read with fs at runtime must be bundled into the serverless functions.
  outputFileTracingIncludes: {
    "/**": ["./src/data/**/*.json"],
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
    ],
  },
};

export default nextConfig;
