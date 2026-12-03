import type { NextConfig } from "next";
import { withEnter } from "./enter/next.mjs";

// GitHub Pages serves a project site from /<repository>/. That prefix is only
// used by the Pages workflow; the Enter preview and publish builds stay at the
// site root.
const pagesBasePath = (process.env.GITHUB_PAGES_BASE_PATH || "").trim();

// Project-level Next.js options go here. `withEnter` adds the platform
// contract (policy-selected static/server output, preview instrumentation,
// dev proxy support) and must stay the default export wrapper.
const nextConfig: NextConfig = {
  ...(pagesBasePath ? { basePath: pagesBasePath } : {}),
  env: { NEXT_PUBLIC_BASE_PATH: pagesBasePath },
};

export default withEnter(nextConfig);
