import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
        hand: ["var(--font-hand)", "cursive"]
      },
      colors: {
        blush: "#f9b8c8",
        rosewine: "#9f324f",
        lavender: "#cab7ff",
        cream: "#fff6e9",
        peach: "#ffd3bd",
        ink: "#331b28"
      },
      boxShadow: {
        glow: "0 0 42px rgba(249, 184, 200, 0.55)",
        glass: "0 24px 80px rgba(90, 34, 69, 0.18)"
      },
      keyframes: {
        floaty: {
          "0%, 100%": { transform: "translate3d(0, 0, 0) rotate(-2deg)" },
          "50%": { transform: "translate3d(0, -18px, 0) rotate(2deg)" }
        },
        heartbeat: {
          "0%, 100%": { transform: "scale(1)" },
          "18%": { transform: "scale(1.16)" },
          "32%": { transform: "scale(1)" },
          "48%": { transform: "scale(1.12)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "100% 50%" }
        }
      },
      animation: {
        floaty: "floaty 7s ease-in-out infinite",
        heartbeat: "heartbeat 1.7s ease-in-out infinite",
        shimmer: "shimmer 4s linear infinite"
      }
    }
  },
  plugins: []
};

export default config;
