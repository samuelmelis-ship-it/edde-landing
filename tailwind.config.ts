import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Edde palette — dark base with violet/magenta "AI magic" accents.
        // Easy to retune from a single source of truth.
        ink: {
          900: "#08080d",
          800: "#0d0d14",
          700: "#13131c",
          600: "#1c1c28",
          500: "#262635",
        },
        violet: {
          DEFAULT: "#8b5cf6",
          deep: "#6d28d9",
          glow: "#a855f7",
        },
        magenta: {
          DEFAULT: "#ec4899",
          deep: "#db2777",
        },
        amber: {
          DEFAULT: "#f59e0b",
        },
        cream: "#f5f3ee",
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-serif", "Georgia", "serif"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "edde-gradient":
          "linear-gradient(135deg, #6d28d9 0%, #ec4899 50%, #f59e0b 100%)",
        "edde-radial":
          "radial-gradient(ellipse at top, rgba(139, 92, 246, 0.25), transparent 60%)",
        "edde-mesh":
          "radial-gradient(at 20% 20%, rgba(139, 92, 246, 0.35) 0px, transparent 50%), radial-gradient(at 80% 0%, rgba(236, 72, 153, 0.25) 0px, transparent 50%), radial-gradient(at 50% 100%, rgba(245, 158, 11, 0.15) 0px, transparent 50%)",
      },
      animation: {
        "drift-slow": "drift 22s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
      },
      keyframes: {
        drift: {
          "0%, 100%": { transform: "translate(0, 0)" },
          "50%": { transform: "translate(8px, -12px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
