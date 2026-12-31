/** @type {import('next').NextConfig} */
const nextConfig = {
  // GitHub Pages needs a static export; the Docker image runs `next start`.
  ...(process.env.BUILD_TARGET === "pages" && {
    output: "export",
    trailingSlash: true,
  }),
  turbopack: {
    root: import.meta.dirname,
    rules: {
      "*.svg": {
        loaders: ["@svgr/webpack"],
        as: "*.js",
      },
    },
  },
};

export default nextConfig;
