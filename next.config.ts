import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/screens/Experiences", destination: "/#experiencia", permanent: true },
      { source: "/screens/Training", destination: "/#formacao", permanent: true },
      { source: "/screens/Habilities", destination: "/#habilidades", permanent: true },
    ];
  },
};

export default nextConfig;
