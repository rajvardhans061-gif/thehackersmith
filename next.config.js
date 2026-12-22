
const path = require("path");

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  outputFileTracingRoot: path.resolve(__dirname),

  async redirects() {
    return [
      {
        source: "/programs/cybersecurity",
        destination: "/programs/soc-analyst",
        permanent: true,
      },
      {
        source: "/programs/cybersecurity-career-accelerator",
        destination: "/programs/soc-analyst",
        permanent: true,
      },
      {
        source: "/programs/ethical-hacking-career-accelerator",
        destination: "/programs/ethical-hacking",
        permanent: true,
      },
      {
        source: "/programs/data-science-ai-career-accelerator",
        destination: "/programs/data-science-ai",
        permanent: true,
      },
    ];
  },

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
