import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0A0705",
        surface: "#110E0A",
        card: "#1A1510",
        border: "#2A2218",
        gold: "#C8973A",
        gold2: "#E8B86D",
        cream: "#F5EDD6",
        text: "#EDE8DF",
        muted: "#6B6355",
        red: "#E05252",
        green: "#4CAF7D",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;