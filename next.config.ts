import type { NextConfig } from "next";

// old multi-page routes now live as sections of the single page
const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/home", destination: "/#skills", permanent: true },
      { source: "/projects", destination: "/#work", permanent: true },
      { source: "/achievements", destination: "/#wins", permanent: true },
      { source: "/about", destination: "/#about", permanent: true },
      { source: "/landingPage", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
