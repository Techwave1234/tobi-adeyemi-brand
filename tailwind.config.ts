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
          DEFAULT: "#111111",
          950: "#0F0F0F",
          900: "#151515",
          800: "#1C1C1C",
          700: "#262626",
          600: "#3A3A3A",
        },
        cream: {
          DEFAULT: "#F5F0E8",
          50: "#FBF8F2",
          100: "#F7F2EA",
          200: "#ECE4D6",
          300: "#D9CEBA",
        },
        gold: {
          DEFAULT: "#C9A227",
          50: "#FBF6E8",
          100: "#F5EBCB",
          200: "#EAD99A",
          300: "#DDC063",
          400: "#C9A227",
          500: "#B38E1F",
          600: "#95751A",
          700: "#745A14",
          800: "#53400F",
          900: "#35290A",
        },
        whatsapp: "#25D366",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-fraunces)", "var(--font-inter)", "system-ui", "serif"],
      },
      boxShadow: {
        glow: "0 0 90px rgba(201, 162, 39, 0.16)",
        card: "0 24px 70px rgba(0, 0, 0, 0.35)",
        "card-hover": "0 32px 90px rgba(0, 0, 0, 0.45)",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      letterSpacing: {
        tightest: "-0.04em",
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
