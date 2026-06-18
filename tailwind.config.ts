import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "void":    "#0B0B0B",
        "void-2":  "#141414",
        "void-3":  "#1E1E1E",
        "bone":    "#EEE9DF",
        "bone-2":  "#E0DAD0",
        "acid":    "#9CFF4A",
        "acid-dim":"#7ACC35",
        "grey":    "#6E6E6E",
        "grey-2":  "#9A9A9A",
      },
      fontFamily: {
        display: ["Syne", "system-ui", "sans-serif"],
        mono:    ["JetBrains Mono", "monospace"],
        sans:    ["Inter", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-massive": ["clamp(4rem, 12vw, 13rem)", { lineHeight: "0.92", letterSpacing: "-0.04em" }],
        "display-2xl": ["clamp(3rem, 8vw, 9rem)",  { lineHeight: "0.95", letterSpacing: "-0.035em" }],
        "display-xl":  ["clamp(2rem, 5vw, 6rem)",  { lineHeight: "1.0",  letterSpacing: "-0.03em" }],
        "display-lg":  ["clamp(1.5rem, 3vw, 4rem)", { lineHeight: "1.05", letterSpacing: "-0.025em" }],
        "display-md":  ["clamp(1.25rem, 2vw, 2.5rem)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "body-lg":     ["1.125rem", { lineHeight: "1.7" }],
        "body-md":     ["1rem",     { lineHeight: "1.65" }],
        "body-sm":     ["0.875rem", { lineHeight: "1.6" }],
        "label":       ["0.6875rem", { lineHeight: "1", letterSpacing: "0.12em" }],
        "mono-sm":     ["0.75rem",  { lineHeight: "1.5", letterSpacing: "0.04em" }],
      },
      animation: {
        "cursor-ping": "cursorPing 1s ease-out infinite",
        "blink": "blink 1.2s step-end infinite",
        "scan": "scan 3s linear infinite",
      },
      keyframes: {
        cursorPing: {
          "0%": { transform: "scale(1)", opacity: "0.8" },
          "100%": { transform: "scale(2.5)", opacity: "0" },
        },
        blink: {
          "0%,100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
