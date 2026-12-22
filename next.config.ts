import type { NextConfig } from "next";

// Site estático: `next build` gera a pasta out/. No GitHub Pages ele fica em /<repositório>.
const config: NextConfig = {
  output: "export",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  turbopack: { root: import.meta.dirname },
};
export default config;
