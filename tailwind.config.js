/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#101114",
        graphite: "#30343B",
        pearl: "#F7F8FA",
        porcelain: "#FFFFFF",
        navy: "#0B1B3D",
        steel: "#536179",
        mist: "#E8ECF3",
        gold: "#B9975B",
      },
      fontFamily: {
        display: ["Noto Serif SC", "Georgia", "serif"],
        body: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 24px 80px rgba(23, 23, 23, 0.10)",
      },
    },
  },
  plugins: [],
};
