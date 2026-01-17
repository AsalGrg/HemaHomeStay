/** @type {import('tailwindcss').Config} */

import fluid, { extract } from "fluid-tailwind";

export default {
  content: {
    files: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    extract,
  },
  theme: {
    screens: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    extend: {
      fontFamily: {
        sansita: ["Sansita", "sans-serif"],
        lato: ["Lato", "sans-serif"],
      },
      colors: {
        primary_white: "#FBFEF9",
        primary_black: "#191923",
        secondary_blue: "#0E79B2",
        accent_pink: "#BF1363",
        accent_yellow: "#F39237",
      },
    },
  },
  plugins: [fluid],
};
