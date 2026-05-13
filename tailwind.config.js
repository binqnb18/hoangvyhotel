/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'cream': '#FAF8F3',
        'dark-brown': '#1A0F08',
        'card-white': '#FFFFFF',
        'primary': {
          DEFAULT: '#8B6914',
          light: '#C9A84C',
          dark: '#6B4F0E',
        },
        'foreground': '#2C1810',
        'muted-text': '#7A6B5A',
        'brand-border': '#E8E0D0',
        'sand': '#E8DCC8',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        body: ['DM Sans', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'hero': ['clamp(2.5rem, 7vw, 6rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'display': ['clamp(2rem, 5vw, 4rem)', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
      },
      animation: {
        'skeleton': 'skeleton-shimmer 1.5s infinite',
        'float': 'float 3s ease-in-out infinite',
        'pulse-ring': 'pulse-ring 2s ease-out infinite',
        'fade-in-up': 'fade-in-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'hero-slide': 'hero-slide-in 1s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        'skeleton-shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(1)', opacity: '0.6' },
          '100%': { transform: 'scale(1.5)', opacity: '0' },
        },
        'fade-in-up': {
          'from': { opacity: '0', transform: 'translateY(30px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
        'hero-slide-in': {
          'from': { opacity: '0', transform: 'translateX(-40px)' },
          'to': { opacity: '1', transform: 'translateX(0)' },
        },
      },
      backgroundImage: {
        'gradient-gold': 'linear-gradient(135deg, #8B6914, #C9A84C)',
        'gradient-dark': 'linear-gradient(to bottom, #1A0F08, #2C1810)',
      },
      boxShadow: {
        'gold': '0 8px 30px rgba(139, 105, 20, 0.25)',
        'gold-lg': '0 20px 60px rgba(139, 105, 20, 0.3)',
        'card': '0 4px 20px rgba(44, 24, 16, 0.08)',
        'card-hover': '0 16px 40px rgba(44, 24, 16, 0.14)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      maxWidth: {
        'content': '1280px',
      },
    },
  },
  plugins: [],
};