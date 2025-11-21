/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FFFCF8",
        "mist-pink": "#FFF0F3",
        slate: "#2F3542",
        "rose-gold": "#C08081",
        "rose-dark": "#A66566",
        "primary": "#ED5327",
        "primary-dark": "#bf3212",
        contrast: "#030405",
        frost: "#F3F3F5",
        glaze: "#FFFFFF",
        "glass-border": "rgba(255, 255, 255, 0.7)",
        "shadow-light": "rgba(15, 23, 42, 0.12)",
        alert: "#E53E3E",
      },
      fontFamily: {
        serif: ["Playfair Display", "serif"],
        sans: ["Space Grotesk", "Inter", "sans-serif"],
        script: ["Caveat", "cursive"],
      },
      boxShadow: {
        glow: "0 28px 60px rgba(15, 23, 42, 0.16)",
        frosted: "0 32px 70px rgba(15, 23, 42, 0.18)",
      },
      backgroundImage: {
        "frosted-glow": "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.8), transparent 45%)",
      },
      animation: {
        "fade-in-up": "fade-in-up 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards",
        "pulse-subtle": "pulse-subtle 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        scroll: "scroll 20s linear infinite",
        sparkle: "sparkle-pop 0.8s ease-out forwards",
      },
      keyframes: {
        "fade-in-up": {
          from: { opacity: 0, transform: "translateY(30px)" },
          to: { opacity: 1, transform: "translateY(0)" },
        },
        "pulse-subtle": {
          "0%, 100%": { opacity: 1, transform: "scale(1)" },
          "50%": { opacity: 0.85, transform: "scale(0.98)" },
        },
        scroll: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "sparkle-pop": {
          "0%": { transform: "scale(0)", opacity: 0 },
          "50%": { transform: "scale(1.2)", opacity: 1 },
          "100%": { transform: "scale(1)", opacity: 0 },
        },
      },
    },
  },
  plugins: [],
};
