/** @type {import('tailwindcss').Config} */

module.exports = {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        primary: "#B262EB",
        secondary: "#3C3C3B",
        quaternary: "#7671FC",
        sextenary: "#ECECEC",
        paragraph: "#6D6E71",
      },
      fontFamily: {
        sans: ["Space Grotesk"],
      },
    },
  },
  plugins: [],
};
