/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f4fb',
          100: '#dbe6f6',
          200: '#b8ccec',
          300: '#8aa9dd',
          400: '#5a82cb',
          500: '#3a63b8',
          600: '#2b4d9e',
          700: '#243e82',
          800: '#1e346b',
          900: '#0f1f45',
          950: '#0a1630',
        },
        royal: {
          400: '#5b8cff',
          500: '#3366ff',
          600: '#2452d8',
          700: '#1d42b5',
        },
        accent: {
          400: '#ffb54d',
          500: '#ff9500',
          600: '#e67e00',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Space Grotesk', 'Sora', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(15, 31, 69, 0.15)',
        card: '0 20px 60px -20px rgba(15, 31, 69, 0.25)',
        glow: '0 0 0 1px rgba(51,102,255,0.12), 0 20px 80px -20px rgba(51,102,255,0.35)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        marquee: 'marquee 30s linear infinite',
        shimmer: 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-16px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}
