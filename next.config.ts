import type { NextConfig } from "next";

const config: NextConfig = {
  turbopack: { root: import.meta.dirname },
  poweredByHeader: false,
  async headers() {
    return [
      { source: "/:path*", headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
      ] },
      // A prévia executa código de terceiros: fica sem origem própria mesmo se aberta fora do iframe.
      { source: "/preview/:path*", headers: [
        { key: "Access-Control-Allow-Origin", value: "*" },
        { key: "Content-Security-Policy", value: "sandbox allow-scripts; frame-ancestors 'self'" },
      ] },
    ];
  },
};
export default config;
