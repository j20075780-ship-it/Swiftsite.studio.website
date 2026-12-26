/** @type {import('tailwind.css').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f2f6fb',
          100: '#e2ecf7',
          200: '#c0d6ec',
          300: '#8fb5dc',
          400: '#5a8fc7',
          500: '#3871ae',
          600: '#2c5a91',
          700: '#254975',
          800: '#213e61',
          900: '#16283f',
          950: '#0d1a2c',
        },
        electric: {
          50: '#eef6ff',
          100: '#d9ecff',
          200: '#bae0ff',
          300: '#86cdff',
          400: '#4bb2ff',
          500: '#2295f4',
          600: '#0b76e0',
          700: '#0a5eb6',
          800: '#0d4e93',
          900: '#124077',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['Sora', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 2px 20px -4px rgba(13, 26, 44, 0.08)',
        card: '0 4px 28px -6px rgba(13, 26, 44, 0.1)',
        lift: '0 16px 44px -12px rgba(13, 26, 44, 0.18)',
      },
      backgroundImage: {
        'hero-glow': 'radial-gradient(ellipse 80% 60% at 70% -10%, rgba(34, 149, 244, 0.14), transparent)',
        grid: 'linear-gradient(rgba(22, 40, 63, 0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(22, 40, 63, 0.045) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};
