/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // ============ EDIT THEME COLORS HERE ============
        ink: "#070608",        // black with a hint of red
        panel: "#100b0e",      // card base
        crimson: "#ef4444",    // red (primary)
        blaze: "#f87171",      // light red
        bolt: "#3b82f6",       // electric blue (secondary)
        ice: "#93c5fd",        // light blue
      },
      fontFamily: {
        display: ['"JetBrains Mono"', "monospace"],
        body: ['"Inter"', "sans-serif"],
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
        blink: {
          "0%, 100%": { opacity: 1 },
          "50%": { opacity: 0.15 },
        },
        drift: {
          "0%": { transform: "translate(0,0) scale(1)" },
          "50%": { transform: "translate(40px,-40px) scale(1.1)" },
          "100%": { transform: "translate(0,0) scale(1)" },
        },
        shimmer: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
      animation: {
        marquee: "marquee 22s linear infinite",
        scan: "scan 9s linear infinite",
        blink: "blink 1.2s step-start infinite",
        drift: "drift 24s ease-in-out infinite",
        shimmer: "shimmer 7s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
