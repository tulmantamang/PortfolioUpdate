/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{ts,tsx,js,jsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#09090B',
        canvas: '#09090B',
        surface: '#111114',
        borderline: '#222227',
        cyan: {
          DEFAULT: '#38BDF8',
          300: '#7DD3FC',
          400: '#38BDF8',
          500: '#0EA5E9',
        },
        emerald: {
          DEFAULT: '#10B981',
          50: '#ECFDF5',
          100: '#D1FAE5',
          200: '#A7F3D0',
          300: '#6EE7B7',
          400: '#34D399',
          500: '#10B981',
          600: '#059669',
          700: '#047857',
          800: '#065F46',
          900: '#064E3B',
          950: '#022C22',
        },
      },
      fontFamily: {
        display: ['var(--font-space-grotesk)', 'Space Grotesk', 'ui-sans-serif', 'system-ui'],
        sans: ['var(--font-space-grotesk)', 'Space Grotesk', 'ui-sans-serif', 'system-ui'],
        mono: ['var(--font-jetbrains)', 'JetBrains Mono', 'Fira Code', 'monospace'],
      },
      animation: {
        'glow-pulse': 'glowPulse 2s ease-in-out infinite alternate',
        'blink-caret': 'blinkCaret 1s step-end infinite',
        'marquee': 'marquee 28s linear infinite',
      },
      keyframes: {
        glowPulse: {
          from: { boxShadow: '0 0 4px rgba(16,185,129,0.35), 0 0 10px rgba(16,185,129,0.15)' },
          to: { boxShadow: '0 0 12px rgba(16,185,129,0.75), 0 0 24px rgba(16,185,129,0.25)' },
        },
        blinkCaret: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
