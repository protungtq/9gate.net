/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#dc2626',
        tap: 'rgb(var(--gate-accent) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['"Noto Sans Display"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
