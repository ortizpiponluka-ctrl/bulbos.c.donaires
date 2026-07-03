import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "var(--ink)",
        cream: "var(--cream)",
        olive: "var(--olive)",
        wine: "var(--wine)",
        sage: "var(--sage)",
        gold: "var(--gold)",
      },
      boxShadow: { soft: "0 24px 70px rgba(37, 45, 28, .12)" },
      borderRadius: { leaf: "34px 8px 34px 8px" },
    },
  },
  plugins: [],
};

export default config;
