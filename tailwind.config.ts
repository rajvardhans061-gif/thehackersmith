import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Editorial Guild & Craft design tokens
        guild: {
          ivory: "#F7F6F2",
          vellum: "#FFFFFF",
          sand: "#ECEAE3",
          ink: "#0B1324",
          "ink-soft": "#162036",
          slate: "#3E4A5E",
          muted: "#647084",
          cobalt: "#1D4ED8",
          "cobalt-hover": "#1E40AF",
          "cobalt-soft": "#DBEAFE",
          teal: "#0F766E",
          "teal-bright": "#2DD4BF",
          "teal-soft": "#CCFBF1",
          rule: "rgba(11, 19, 36, 0.11)",
          "rule-dark": "rgba(247, 246, 242, 0.14)",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
        mono: ["var(--font-ibm-plex-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        shell: "1200px",
      },
      boxShadow: {
        editorial: "0 1px 2px rgba(11, 19, 36, 0.05), 0 12px 32px rgba(11, 19, 36, 0.08)",
        "editorial-lg": "0 4px 12px rgba(11, 19, 36, 0.06), 0 24px 48px rgba(11, 19, 36, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
