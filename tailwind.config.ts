import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        base: "#050810",
        surface: "#0A0F1C",
        panel: "#0D1424",
        raised: "#111A2E",
        line: "rgba(148, 163, 184, 0.14)",
        brand: {
          DEFAULT: "#2E6BFF",
          bright: "#5B8CFF",
          deep: "#1E4FD6",
        },
        cyanx: {
          DEFAULT: "#22D3EE",
          soft: "#7DE4F7",
        },
        ink: "#F2F5FA",
        mist: "#9AA7BD",
        muted: "#66748F",
        success: "#34D399",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        shell: "1180px",
      },
      boxShadow: {
        card: "0 16px 40px rgba(2, 6, 18, 0.5)",
        "card-lg": "0 24px 64px rgba(2, 6, 18, 0.6)",
        cta: "0 8px 24px rgba(46, 107, 255, 0.28)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
        "float-slow": "float-slow 8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
