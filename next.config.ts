import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow cross-origin requests from local network devices during development
  // Note: This property will be required in a future Next.js version
  // Currently, the warning is informational and doesn't affect functionality
  allowedDevOrigins: [
    '192.168.1.91', // Your local network IP
    'localhost',
    '127.0.0.1',
  ] as any, // Type assertion for forward compatibility
};

export default nextConfig;
