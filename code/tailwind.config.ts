import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        navy: {
          DEFAULT: "#0F1433",
          deep: "#0A0E26",
        },
        surface: "#161C42",
        line: "rgba(255, 255, 255, 0.12)",
        muted: "#AEB6D3",
        brand: {
          DEFAULT: "#247CF8",
          dark: "#1E6AD6",
          light: "#6BA6FF",
        },
      },
      container: {
        screens: {
          DEFAULT: "1200px",
        },
        center: true,
        padding: "1.5rem",
      },
     screens:{
      xs:"450px"
     },
      keyframes: {
        "line-in": {
          from: { opacity: "0", transform: "translateX(-8px)" },
        },
      },
      animation: {
        "line-in": "line-in 0.4s ease-out backwards",
      },
     fontFamily: {
      sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
      mono: ['var(--font-geist-mono)', 'monospace'],
    },
    },
  },
  plugins: [],
} satisfies Config;
