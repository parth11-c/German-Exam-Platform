import type { NextConfig } from "next";

const resolvedPublishableKey =
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY ||
  process.env.CLERK_PUBLISHABLE_KEY ||
  "";

const nextConfig: NextConfig = {
  /* config options here */
  ...(resolvedPublishableKey
    ? {
        env: {
          NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: resolvedPublishableKey,
        },
      }
    : {}),
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
