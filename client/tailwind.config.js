/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        neon: {
          pink: "#ff2bd6",
          purple: "#7c3aed",
          blue: "#22d3ee",
          green: "#34d399",
        },
        glass: "rgba(255,255,255,0.06)",
      },
      fontFamily: {
        sans: ['"SF Pro Display"', "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 32px rgba(124,58,237,0.55), 0 0 64px rgba(34,211,238,0.25)",
        soft: "0 8px 32px rgba(0,0,0,0.35)",
      },
      backdropBlur: {
        xs: "2px",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 2.2s linear infinite",
        "pulse-slow": "pulse 3s cubic-bezier(0.4,0,0.6,1) infinite",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-400px 0" },
          "100%": { backgroundPosition: "400px 0" },
        },
      },
    },
  },
  plugins: [],
};
