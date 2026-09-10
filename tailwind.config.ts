import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        muted: "var(--muted)",
        surface: {
          base: "var(--surface-base)",
          raised: "var(--surface-raised)",
          card: "var(--surface-card)",
        },
        line: {
          subtle: "var(--line-subtle)",
          strong: "var(--line-strong)",
        },
      },
    },
  },
  plugins: [],
};
export default config;
