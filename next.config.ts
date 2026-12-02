import type { NextConfig } from "next";

// GitHub Pages serves the site from https://<user>.github.io/<repo-name>/,
// so the GitHub Actions workflow sets NEXT_PUBLIC_BASE_PATH to "/<repo-name>".
// Locally it is empty, so the app runs at http://localhost:3000/.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  /* config options here */
  output: "export", // build plain HTML/CSS/JS into the "out" folder
  basePath,
  trailingSlash: true, // /courses -> /courses/index.html (works on GitHub Pages)
  images: { unoptimized: true },
  // Note: "cacheComponents" and "partialPrefetching" from the starter template
  // were removed because they need a Node.js server and cannot be used with
  // output: "export" (GitHub Pages only hosts static files).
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
