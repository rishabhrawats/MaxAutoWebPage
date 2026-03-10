import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#6366F1",
          secondary: "#06B6D4",
          accent: "#22C55E",
          bg: "#0F172A"
        }
      },
      boxShadow: {
        glow: "0 0 60px rgba(99, 102, 241, 0.25)"
      },
      backgroundImage: {
        "hero-gradient":
          "radial-gradient(circle at 20% 20%, rgba(99,102,241,.35), transparent 35%), radial-gradient(circle at 80% 0%, rgba(6,182,212,.25), transparent 40%), linear-gradient(180deg, #0F172A 0%, #0B1222 100%)"
      }
    }
  },
  plugins: []
};

export default config;
