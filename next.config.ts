import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
    // Photos are shrunk in the browser before upload; this leaves headroom.
    serverActions: { bodySizeLimit: "4mb" },
  },
  // Serverless hosts only ship traced files. Without a hosted database, the one
  // created during the build goes along so public pages can still be read.
  outputFileTracingIncludes: { "/*": ["./data/rahma.db", "./node_modules/@libsql/linux-*/**/*"] },
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  headers: async () => [
    {
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(self)" },
      ],
    },
  ],
};

export default nextConfig;
