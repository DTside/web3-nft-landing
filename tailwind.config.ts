import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // ТЗ: "глубокий черный"
        background: "#050505", 
        surface: "#121212", 
        
        // ТЗ: "неоновый фиолетовый" (основной)
        primary: {
          DEFAULT: "#7C3AED", // Violet 600
          glow: "#8B5CF6",    // Violet 500
          dark: "#5B21B6",
        },
        
        // ТЗ: "ярко-зеленый" (успех/коннект)
        accent: "#10B981", 
        
        // Ошибка
        error: "#EF4444",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        display: ["var(--font-orbitron)", "sans-serif"],
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(circle at center, rgba(124, 58, 237, 0.15) 0%, rgba(5, 5, 5, 0) 70%)',
      }
    },
  },
  plugins: [],
};
export default config;