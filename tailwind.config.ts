import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0B0C0E", // wet graphite — base background
          900: "#0B0C0E",
          800: "#101216",
          700: "#15171C",
          600: "#1B1E24",
          500: "#23262D",
        },
        bone: {
          DEFAULT: "#ECE8DF", // warm off-white — primary text
          dim: "#B7B4AC",
        },
        mute: "#7C7E85", // cool gray — secondary text
        sand: {
          DEFAULT: "#C9B68C", // platinum sand — rare accent
          deep: "#A8946B",
        },
        hair: "rgba(236,232,223,0.10)", // hairline borders
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.04em",
        label: "0.22em",
      },
      maxWidth: {
        edge: "1320px",
      },
      transitionTimingFunction: {
        gloss: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        rake: {
          "0%": { transform: "translateX(-130%) skewX(-14deg)" },
          "100%": { transform: "translateX(230%) skewX(-14deg)" },
        },
        drift: {
          "0%,100%": { transform: "translate3d(0,0,0) scale(1)" },
          "50%": { transform: "translate3d(2%,-2%,0) scale(1.06)" },
        },
      },
      animation: {
        rake: "rake 7s var(--ease-gloss,cubic-bezier(0.16,1,0.3,1)) infinite",
        drift: "drift 16s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
