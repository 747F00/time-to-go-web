import forms from "@tailwindcss/forms";
import plugin from "tailwindcss/plugin";

import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  plugins: [
    forms,
    plugin(({ matchUtilities, theme }) => {
      matchUtilities(
        {
          "animate-fade-in": (value) => ({
            animation: `fade-in 0.5s ease-in-out ${value} both`,
          }),
          "animate-fade-out": (value) => ({
            animation: `fade-out 0.5s ease-in-out ${value} both`,
          }),
        },
        { values: theme("transitionDelay") }
      );
    }),
  ],
  theme: {
    extend: {
      keyframes: {
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "fade-out": {
          from: { opacity: "1" },
          to: { opacity: "0" },
        },
        "spin-elastic-out": {
          "0%": { transform: "rotate(0deg)" },
          "16%": { transform: "rotate(475deg)" },
          "28%": { transform: "rotate(313deg)" },
          "44%": { transform: "rotate(378deg)" },
          "59%": { transform: "rotate(352deg)" },
          "73%": { transform: "rotate(363deg)" },
          "88%": { transform: "rotate(360deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.5s ease-in-out both",
        "fade-out": "fade-out 0.5s ease-in-out forwards",
        "elastic-spin": "spin-elastic-out 2s infinite",
      },
    },
  },
};
export default config;
