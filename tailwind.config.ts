import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        plum: "#172B39",
        cream: "#F7F9FA",
        bubble: "#D7EAE5",
        lilac: "#E3EDF0",
        yellow: "#E6F2EE",
        mint: "#D6E8E3",
        muted: "#516673",
        accent: "#11786D",
        line: "#DCE5E8",
      },
      fontFamily: { sans: ["Persian", "Tahoma", "Arial", "sans-serif"] },
      borderRadius: { card: "1rem" },
    },
  },
  plugins: [],
} satisfies Config;
