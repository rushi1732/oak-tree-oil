/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#F2F7F4',
          100: '#E1EDE6',
          200: '#C2DCCF',
          300: '#97C3AE',
          400: '#64A286',
          500: '#3D8264',
          600: '#2C684F',
          700: '#22523F',
          800: '#1B4332', // Primary brand deep forest
          900: '#143427', // Deep forest night
          950: '#0B1D16', // Near black forest
        },
        amber: {
          50: '#FFFBEB',
          100: '#FEF3C7',
          200: '#FDE68A',
          300: '#FCD34D',
          400: '#FBBF24',
          500: '#F59E0B',
          600: '#D97706',
          700: '#B45309', // Warm golden oil amber
          800: '#92400E',
          900: '#78350F',
        },
        cream: {
          50: '#FDFBF7', // Page background
          100: '#F8F4EC',
          200: '#F0E7D8',
          300: '#E4D5BE',
          400: '#D4BFA0',
          500: '#C1A680',
          600: '#A98963',
          700: '#8A6D4C',
          800: '#6E553D',
          900: '#5A4633',
        },
        earth: {
          50: '#F7F6F5',
          100: '#EAE6E2',
          200: '#D7CDC5',
          300: '#BDB0A3',
          400: '#A29081',
          500: '#877464',
          600: '#6E5D4F',
          700: '#57493E',
          800: '#433830',
          900: '#2C2520',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(20, 52, 39, 0.08)',
        'premium': '0 12px 35px -4px rgba(20, 52, 39, 0.12)',
        'elevated': '0 20px 45px -8px rgba(20, 52, 39, 0.18)',
      }
    },
  },
  plugins: [],
}
