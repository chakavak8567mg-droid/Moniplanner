/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ['Vazirmatn', 'Tahoma', 'sans-serif'],
      },
      colors: {
        appbg: 'var(--bg-app)',
        cardbg: 'var(--bg-card)',
        softbg: 'var(--bg-soft)',
        accent: 'var(--color-accent)',
        accentSoft: 'var(--color-accent-soft)',
        ink: 'var(--color-ink)',
        muted: 'var(--color-muted)',
        borderc: 'var(--color-border)',
      },
    },
  },
  plugins: [],
};
