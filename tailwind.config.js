/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'app-bg': 'hsl(210, 30%, 95%)',
        'app-accent': 'hsl(30, 90%, 60%)',
        'app-primary': 'hsl(200, 90%, 55%)',
        'app-surface': 'hsl(0, 0%, 100%)',
        'app-text-primary': 'hsl(210, 20%, 20%)',
        'app-text-secondary': 'hsl(210, 15%, 50%)',
      },
      borderRadius: {
        'app-sm': '6px',
        'app-md': '10px',
        'app-lg': '16px',
        'app-xl': '24px',
      },
      spacing: {
        'app-sm': '8px',
        'app-md': '12px',
        'app-lg': '20px',
        'app-xl': '32px',
      },
      boxShadow: {
        'app-card': '0 4px 12px hsla(210, 15%, 70%, 0.1)',
        'app-modal': '0 8px 24px hsla(210, 15%, 70%, 0.12)',
      },
      animation: {
        'fade-in': 'fadeIn 250ms cubic-bezier(0.22,1,0.36,1)',
        'slide-up': 'slideUp 400ms cubic-bezier(0.22,1,0.36,1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}