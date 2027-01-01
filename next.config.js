/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // sanitize-html loads htmlparser2, an ES module, with require(). That fails on
  // Vercel, so it is built into the server code with the ES modules it uses.
  // "loose" lets the build accept the require().
  transpilePackages: [
    "sanitize-html",
    "htmlparser2",
    "domhandler",
    "domutils",
    "dom-serializer",
    "domelementtype",
    "entities",
  ],
  experimental: { esmExternals: "loose" },
  eslint: {
    // Warning: This allows production builds to successfully complete even if
    // your project has ESLint errors.
    ignoreDuringBuilds: true,
  },
}

module.exports = nextConfig
