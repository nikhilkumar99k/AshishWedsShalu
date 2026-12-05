import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ivory: { DEFAULT: "#FBF3E2", deep: "#EEDBB4" },
        // haldi / marigold yellow and gulabi / rani pink accents
        marigold: { light: "#FBE4AE", DEFAULT: "#EFA92E", deep: "#C97D0A" },
        rani: { light: "#FAE0DD", DEFAULT: "#E07B92", deep: "#B8435A" },
        champagne: "#EED9AE",
        sand: "#E6D5B5",
        gold: { light: "#D9BE88", DEFAULT: "#B8925A", deep: "#8C6A32" },
        maroon: { light: "#9B2D3C", DEFAULT: "#7A1F2B", deep: "#561420" },
        ink: { DEFAULT: "#3B2A20", soft: "#6B5646" },
        blush: { DEFAULT: "#EFC9C3", deep: "#D99A93" },
        leaf: "#7D8A5A",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "var(--font-deva)", "Georgia", "serif"],
        script: ["var(--font-script-s)", "var(--font-script)", "var(--font-script-hi)", "cursive"],
        display: ["var(--font-display)", "var(--font-deva)", "serif"],
        deva: ["var(--font-deva)", "serif"],
      },
      boxShadow: {
        card: "0 1px 0 rgba(184,146,90,0.25), 0 18px 40px -24px rgba(86,20,32,0.35)",
        soft: "0 10px 30px -18px rgba(59,42,32,0.45)",
      },
      keyframes: {
        sway: { "0%,100%": { transform: "rotate(-3deg)" }, "50%": { transform: "rotate(3deg)" } },
        spinSlow: { to: { transform: "rotate(360deg)" } },
        fall: {
          "0%": { transform: "translate3d(0,-10vh,0) rotate(0deg)", opacity: "0" },
          "10%": { opacity: "1" },
          "90%": { opacity: "0.9" },
          "100%": { transform: "translate3d(var(--drift),110vh,0) rotate(var(--spin))", opacity: "0" },
        },
        shimmer: { "0%": { backgroundPosition: "-200% 0" }, "100%": { backgroundPosition: "200% 0" } },
        flicker: { "0%,100%": { transform: "scaleY(1)", opacity: "1" }, "50%": { transform: "scaleY(1.12)", opacity: ".85" } },
      },
      animation: {
        sway: "sway 5s ease-in-out infinite",
        "spin-slow": "spinSlow 80s linear infinite",
        shimmer: "shimmer 6s linear infinite",
        flicker: "flicker 1.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
