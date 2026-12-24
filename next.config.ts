import type { NextConfig } from "next";
import { withPayload } from "@payloadcms/next/withPayload";

const nextConfig: NextConfig = {
  // The site is now a single page; keep old links and search results working.
  async redirects() {
    return [
      { source: "/about", destination: "/#about", permanent: false },
      { source: "/projects", destination: "/#work", permanent: false },
      { source: "/projects/:id", destination: "/#work", permanent: false },
    ];
  },
};

export default withPayload(nextConfig);
