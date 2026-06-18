import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        void: "rgb(var(--color-void) / <alpha-value>)",
        panel: "rgb(var(--color-panel) / <alpha-value>)",
        line: "rgb(var(--color-line) / <alpha-value>)",
        text: "rgb(var(--color-text) / <alpha-value>)",
        dim: "rgb(var(--color-dim) / <alpha-value>)",
        accent: "rgb(var(--color-accent) / <alpha-value>)",
        secondary: "rgb(var(--color-secondary) / <alpha-value>)",
        success: "rgb(var(--color-success) / <alpha-value>)",
        warning: "rgb(var(--color-warning) / <alpha-value>)",
        surface: "rgb(var(--color-surface) / <alpha-value>)",
        "surface-raised": "rgb(var(--color-surface-raised) / <alpha-value>)"
      },
      boxShadow: {
        glass: "0 18px 60px rgba(0, 0, 0, 0.32)",
        neon: "0 0 0 1px rgba(78, 248, 255, 0.16), 0 0 32px rgba(78, 248, 255, 0.18)",
        orb: "0 16px 50px rgba(78, 248, 255, 0.22)"
      },
      borderRadius: {
        panel: "8px"
      },
      opacity: {
        8: "0.08",
        12: "0.12",
        14: "0.14",
        18: "0.18",
        22: "0.22",
        24: "0.24",
        26: "0.26",
        28: "0.28",
        32: "0.32",
        35: "0.35",
        42: "0.42",
        45: "0.45",
        55: "0.55",
        58: "0.58",
        62: "0.62",
        64: "0.64",
        72: "0.72",
        78: "0.78",
        82: "0.82",
        88: "0.88"
      },
      backgroundImage: {
        aurora:
          "radial-gradient(circle at top left, rgba(0, 240, 255, 0.18), transparent 36%), radial-gradient(circle at 80% 12%, rgba(181, 108, 255, 0.18), transparent 28%), linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0))"
      },
      animation: {
        pulseSoft: "pulseSoft 3.6s ease-in-out infinite",
        drift: "drift 14s ease-in-out infinite",
        scan: "scan 8s linear infinite",
        shimmer: "shimmer 3s linear infinite",
        blink: "blink 1s step-end infinite",
        float: "float 6s ease-in-out infinite",
        "glow-pulse": "glow-pulse 3s ease-in-out infinite",
        "gradient-shift": "gradient-shift 8s ease infinite"
      },
      keyframes: {
        pulseSoft: {
          "0%, 100%": { transform: "scale(1)", opacity: "0.8" },
          "50%": { transform: "scale(1.04)", opacity: "1" }
        },
        drift: {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "33%": { transform: "translate3d(12px, -10px, 0)" },
          "66%": { transform: "translate3d(-10px, 14px, 0)" }
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" }
        },
        blink: {
          "50%": { opacity: "0" }
        }
      }
    }
  },
  plugins: []
};

export default config;
