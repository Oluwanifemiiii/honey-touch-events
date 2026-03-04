import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
     
        display: ["Beverly", "Cormorant Garamond", "Georgia", "serif"],
        body: ["Montserrat", "system-ui", "sans-serif"],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",

        honey: {
          teal: "hsl(var(--honey-teal))",
          "teal-light": "hsl(189 55% 22%)",
          touch: "hsl(var(--touch-teal))",
          gold: "hsl(var(--honey-gold))",
          "gold-bright": "hsl(var(--honey-gold-bright))",
          cream: "hsl(var(--soft-cream))",
          white: "hsl(var(--pure-white))",
        },

        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },

        // Brand color fallbacks (hex)
        "honey-gold": "#DDB980",
        "soft-cream": "#F6F2EC",
        "honey-teal": "#12373F",
        "touch-teal": "#255046",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-in": {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in-left": {
          from: { opacity: "0", transform: "translateX(-50px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        "scale-in": {
          from: { opacity: "0", transform: "scale(0.9)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
        "honey-flow": {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-20px) rotate(2deg)" },
        },
        bloom: {
          from: { transform: "scale(0) rotate(-45deg)", opacity: "0" },
          to: { transform: "scale(1) rotate(0deg)", opacity: "1" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.6s ease-out forwards",
        "slide-in-left": "slide-in-left 0.6s ease-out forwards",
        "scale-in": "scale-in 0.4s ease-out forwards",
        "honey-flow": "honey-flow 8s ease infinite",
        float: "float 6s ease-in-out infinite",
        bloom: "bloom 0.8s ease-out forwards",
      },
      backgroundImage: {
        "gradient-honey":
          "linear-gradient(135deg, #DDB980 0%, #F6F2EC 50%, hsl(35 60% 55%) 100%)",
        "gradient-teal":
          "linear-gradient(135deg, hsl(var(--honey-teal)) 0%, hsl(var(--touch-teal)) 100%)",
        "gradient-radial": "radial-gradient(circle, var(--tw-gradient-stops))",
      },
      boxShadow: {
        gold: "0 4px 30px -4px hsl(40 56% 68% / 0.4)",
        soft: "0 4px 20px -4px hsl(189 55% 16% / 0.1)",
        elevated: "0 12px 40px -8px hsl(189 55% 16% / 0.15)",
        deep: "0 20px 60px -12px hsl(189 55% 16% / 0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
