/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // Legacy program URLs from the pre-relaunch site (formerly indexed).
      // Each maps to the current flagship program covering the same subject.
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
};

module.exports = nextConfig;
