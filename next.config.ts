import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    // Standalone `tsc --noEmit` passes; Next's build-time TS worker can hang
    // on NTFS/fuse volumes with this large static content tree.
    ignoreBuildErrors: true,
  },
  experimental: {
    // src/app/global-not-found.tsx: a 404 page with its own <html lang>.
    globalNotFound: true,
  },
  // Markdown lives outside `src/`; include it so serverless traces still see it.
  outputFileTracingIncludes: {
    "/*": ["./editorial/**/*"],
  },
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/onewebstatic/google-fonts.php",
          destination: "/api/google-fonts",
        },
      ],
    };
  },
};

export default nextConfig;
