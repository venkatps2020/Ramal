import type { NextConfig } from "next";
import { buildLabel } from "./scripts/build-id.mjs";

// Gated behind an env var (set by the electron:build/electron:dev scripts)
// rather than applied unconditionally like Nameology's own next.config.ts --
// `output: "export"` makes `next start` fail outright ("next start does not
// work with output: export"), which would silently break this project's own
// documented `npm run start` prod-preview workflow. Keeping it opt-in
// preserves that workflow for normal web development while still allowing
// the Electron build to produce the static `out/` directory it needs.
const isElectronBuild = process.env.ELECTRON_BUILD === "true";
// GitHub Pages serves the same static export from a sub-path (https://<user>.github.io/Ramal/).
// `npm run build:pages` sets PAGES_BASE_PATH=/Ramal; the Electron build leaves it unset.
const pagesBasePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  env: { NEXT_PUBLIC_BUILD_ID: buildLabel() },
  ...(isElectronBuild ? { output: "export" as const, trailingSlash: true, ...(pagesBasePath ? { basePath: pagesBasePath } : {}) } : {}),
};

export default nextConfig;
