import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          900: "#0a0712",
          800: "#160b29",
          700: "#160b2b",
          600: "#170c2c",
          500: "#1c0d34",
        },
        violet: {
          DEFAULT: "#8d44ed",
          deep: "#7e3ce8",
          glow: "#a454f5",
        },
        magenta: {
          DEFAULT: "#8d44ed",
          deep: "#7e3ce8",
        },
        amber: {
          DEFAULT: "#8d44ed",
        },
        brand: {
          text: {
            dark: "#08070f",
            light: "#c9c6cf",
            accent: "#5c2987",
          },
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-serif", "Georgia", "serif"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "edde-gradient":
          "linear-gradient(135deg, #7e3ce8 0%, #8d44ed 50%, #a454f5 100%)",
        "edde-radial":
          "radial-gradient(ellipse at top, rgba(141, 68, 237, 0.25), transparent 60%)",
        "edde-mesh":
          "radial-gradient(at 20% 20%, rgba(141, 68, 237, 0.35) 0px, transparent 50%), radial-gradient(at 80% 0%, rgba(164, 84, 245, 0.25) 0px, transparent 50%), radial-gradient(at 50% 100%, rgba(126, 60, 232, 0.15) 0px, transparent 50%)",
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
