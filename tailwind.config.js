/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210 20% 98%)',
        accent: 'hsl(210 80% 55%)',
        border: 'hsl(210 25% 85%)',
        primary: 'hsl(140 60% 48%)',
        surface: 'hsl(0 0% 100%)',
        textPrimary: 'hsl(210 30% 15%)',
        textSecondary: 'hsl(210 25% 45%)',
        dark: {
          bg: 'hsl(220 13% 9%)',
          surface: 'hsl(220 13% 14%)',
          border: 'hsl(220 13% 20%)',
          text: 'hsl(220 9% 89%)',
          textSecondary: 'hsl(220 9% 70%)',
        },
        weather: {
          good: 'hsl(120 60% 50%)',
          warning: 'hsl(40 90% 55%)',
          danger: 'hsl(0 75% 55%)',
        }
      },
      borderRadius: {
        sm: '6px',
        md: '10px',
        lg: '16px',
        xl: '24px',
      },
      boxShadow: {
        sm: '0 1px 2px hsla(0, 0%, 0%, 0.05)',
        md: '0 4px 10px hsla(0, 0%, 0%, 0.08)',
        card: '0 8px 24px hsla(0, 0%, 0%, 0.12)',
      },
      spacing: {
        xs: '4px',
        sm: '8px',
        md: '12px',
        lg: '16px',
        xl: '24px',
      },
    },
  },
  plugins: [],
}