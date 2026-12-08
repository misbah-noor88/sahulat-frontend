/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Purane naam wohi hain taake baqi pages na tootein, sirf rang badle hain
        brand: { DEFAULT: "#5B3DF5", deep: "#2A1B8F", soft: "#ECE8FF" },
        gold: { DEFAULT: "#FF6B57", soft: "#FFE8E3" }, // ab coral
        sun: { DEFAULT: "#FFC53D", soft: "#FFF4D6" },
        mint: { DEFAULT: "#1FC8A0", soft: "#D9F7EF" },
        ink: "#1B1740",
        paper: "#FAF8FF",
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', "sans-serif"],
        body: ["Figtree", "sans-serif"],
      },
      boxShadow: {
        glow: "0 14px 30px -12px rgba(91,61,245,0.55)",
        gold: "0 14px 30px -12px rgba(255,107,87,0.6)",
        pop: "6px 6px 0 0 #1B1740",
      },
    },
  },
  plugins: [],
};