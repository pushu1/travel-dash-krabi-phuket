/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        abyss: {
          950: '#020C14',
          900: '#041524', // Deep Ocean Blue
          850: '#061E31',
          800: '#0A2B45',
          700: '#0E3A5C',
        },
        turquoise: {
          DEFAULT: '#0EA5A4', // Andaman Turquoise
          light: '#2DD4BF',
          dark: '#0B7C7B',
        },
        tropical: {
          DEFAULT: '#0D9488', // Tropical Emerald Green
          emerald: '#059669',
          lagoon: '#14B8A6',
        },
        ivory: {
          warm: '#FAF6EE', // Warm White
          sand: '#F5EFE6',
        },
        gold: {
          champagne: '#D4AF37', // Subtle Golden Accents
          light: '#E8CC70',
          dark: '#A6831B',
        },
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Cormorant Garamond', 'Playfair Display', 'Georgia', 'serif'],
        sans: ['var(--font-jakarta)', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-subtle': 'pulse 5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};
