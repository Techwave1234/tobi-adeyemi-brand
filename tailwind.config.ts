import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#08080A",
          950: "#050506",
          900: "#0B0B0E",
          800: "#111114",
          700: "#18181D",
          600: "#232329",
        },
        cream: {
          DEFAULT: "#F6F2E9",
          50: "#FCFAF5",
          100: "#FBF8F2",
          200: "#EEE8DB",
          300: "#E2D9C7",
        },
        gold: {
          DEFAULT: "#D9A84A",
          50: "#FBF6EA",
          100: "#F5E7C6",
          200: "#ECD39A",
          300: "#E3BF6F",
          400: "#D9A84A",
          500: "#C8922F",
          600: "#A97622",
          700: "#82591B",
          800: "#5B3D14",
          900: "#3A270D",
        },
        whatsapp: "#25D366",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-sora)", "var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 90px rgba(217, 168, 74, 0.2)",
        card: "0 24px 70px rgba(0, 0, 0, 0.28)",
        "card-hover": "0 30px 80px rgba(0, 0, 0, 0.36)",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      letterSpacing: {
        tightest: "-0.045em",
      },
      keyframes: {
        "float-slow": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.75" },
        },
      },
      animation: {
        "float-slow": "float-slow 7s ease-in-out infinite",
        "pulse-soft": "pulse-soft 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
