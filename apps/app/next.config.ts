import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: [
    "@debo/db",
    "@debo/types",
    "@debo/config",
    "@debo/storage",
    "@debo/memory",
    "@debo/ai",
    "@debo/ui",
  ],
  serverExternalPackages: ["better-sqlite3"],
};

export default nextConfig;
