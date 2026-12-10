import type { NextConfig } from "next";
import redirects from "./content/redirects.json";

const nextConfig: NextConfig = {
  trailingSlash: true,
  async redirects() {
    return redirects.map(({ source, destination }) => ({
      source: source.endsWith("/*") ? `${source.slice(0, -2)}/:path*` : source,
      destination,
      permanent: true,
    }));
  },
};

export default nextConfig;
