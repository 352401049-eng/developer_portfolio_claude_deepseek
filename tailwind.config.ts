import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#FAFAFA",
        foreground: "#1A1A1A",
        muted: "#6B7280",
        accent: "#2563EB",
        border: "#E5E7EB",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      fontSize: {
        "h1": ["3rem", { lineHeight: "1.2", fontWeight: "700" }],
        "h2": ["1.875rem", { lineHeight: "1.3", fontWeight: "600" }],
        "h3": ["1.25rem", { lineHeight: "1.4", fontWeight: "600" }],
      },
      maxWidth: {
        content: "960px",
      },
      spacing: {
        section: "120px",
      },
    },
  },
  plugins: [],
};

export default config;
