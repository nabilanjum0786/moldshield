import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // One canonical URL shape site-wide (audit 2026-12-25):
  // /ohio/dayton redirects to /ohio/dayton/ instead of both serving 200.
  trailingSlash: true,
};

export default nextConfig;
