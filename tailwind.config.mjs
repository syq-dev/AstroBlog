import defaultTheme from "tailwindcss/defaultTheme";

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", ...defaultTheme.fontFamily.sans],
        serif: ["Lora", ...defaultTheme.fontFamily.serif],
      },
      colors: {
        paper: "#fcfbf9",
        rule: "#e7e4df",
        ink: {
          DEFAULT: "#1b1b1b",
          muted: "#6f6b66",
          faint: "#a39e98",
        },
        accent: "#ee6c4d",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
