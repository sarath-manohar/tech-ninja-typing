/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Orbitron", "Inter", "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"]
      },
      boxShadow: {
        neon: "0 0 26px rgba(56, 189, 248, 0.42), 0 0 60px rgba(168, 85, 247, 0.28)",
        violet: "0 0 34px rgba(168, 85, 247, 0.38)"
      },
      animation: {
        glow: "glow 2.4s ease-in-out infinite",
        float: "float 5s ease-in-out infinite",
        scan: "scan 4s linear infinite"
      },
      keyframes: {
        glow: {
          "0%, 100%": { boxShadow: "0 0 18px rgba(56, 189, 248, 0.45), 0 0 38px rgba(168, 85, 247, 0.28)" },
          "50%": { boxShadow: "0 0 28px rgba(56, 189, 248, 0.78), 0 0 70px rgba(168, 85, 247, 0.48)" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" }
        },
        scan: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" }
        }
      }
    }
  },
  plugins: []
};
