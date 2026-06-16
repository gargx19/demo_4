/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Cormorant Garamond", "Georgia", "serif"],
        body: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        night: "#090707",
        charcoal: "#171213",
        champagne: "#f1d19a",
        rose: "#d88b91",
        blush: "#f6c8cf",
        pearl: "#fff8ef",
        lavender: "#bba7ff",
      },
      boxShadow: {
        glow: "0 24px 80px rgba(216, 139, 145, 0.24)",
        gold: "0 18px 70px rgba(241, 209, 154, 0.18)",
      },
      keyframes: {
        shimmer: {
          "0%": { transform: "translateX(-120%) skewX(-18deg)" },
          "100%": { transform: "translateX(220%) skewX(-18deg)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translate3d(0, 0, 0) rotate(0deg)" },
          "50%": { transform: "translate3d(0, -18px, 0) rotate(2deg)" },
        },
        sparkle: {
          "0%, 100%": { opacity: 0.15, transform: "scale(0.75)" },
          "50%": { opacity: 0.75, transform: "scale(1.35)" },
        },
        gradientMove: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        lineGlow: {
          "0%, 100%": { transform: "scaleX(0.35)", opacity: 0.55 },
          "50%": { transform: "scaleX(1)", opacity: 1 },
        },
      },
      animation: {
        shimmer: "shimmer 1.35s ease forwards",
        floatSlow: "floatSlow 8s ease-in-out infinite",
        sparkle: "sparkle 3.8s ease-in-out infinite",
        gradientMove: "gradientMove 12s ease infinite",
        lineGlow: "lineGlow 1.8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
