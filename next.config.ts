import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  turbopack: { root: process.cwd() },
  experimental: { turbopackUseSystemTlsCerts: true },
};
export default nextConfig;
