import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#070B12",
        gold: "#C8A96A",
        ink: "#17171C",
        mist: "#EFE5D2",
        emerald: "#1A6B55",
        ember: "#A7562C",
      },
      boxShadow: {
        soft: "0 30px 100px rgba(0, 0, 0, 0.28)",
        glow: "0 25px 80px rgba(200, 169, 106, 0.18)",
      },
      backgroundImage: {
        "hero-grid":
          "radial-gradient(circle at 12% 18%, rgba(26,107,85,0.34), transparent 24%), radial-gradient(circle at 88% 12%, rgba(167,86,44,0.22), transparent 24%), linear-gradient(120deg, rgba(7,11,18,1) 0%, rgba(13,19,31,1) 52%, rgba(7,11,18,1) 100%)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        float: "float 7s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
