import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // there is a stray package-lock.json in the user home dir; pin the root here
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
